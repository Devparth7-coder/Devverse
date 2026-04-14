import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const url = process.env.DEVVERSE_URL || "http://127.0.0.1:5173";
const port = Number(process.env.DEVVERSE_DEBUG_PORT || 9233);
const chromePath =
  process.env.CHROME_PATH ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const userDataDir = resolve(".browser-profile");
const screenshotDir = resolve("artifacts");

const delay = (milliseconds) => new Promise((resolveDelay) => setTimeout(resolveDelay, milliseconds));

async function waitForDebugger() {
  const endpoint = `http://127.0.0.1:${port}/json`;

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(endpoint);
      const pages = await response.json();
      const page = pages.find((entry) => entry.type === "page");
      if (page?.webSocketDebuggerUrl) {
        return page.webSocketDebuggerUrl;
      }
    } catch {
      await delay(250);
    }
  }

  throw new Error("Chrome remote debugger did not become available.");
}

function connect(webSocketUrl) {
  const socket = new WebSocket(webSocketUrl);
  let id = 0;
  const pending = new Map();
  const events = new Map();
  const logs = [];

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);

    if (message.id && pending.has(message.id)) {
      const { resolve: resolvePending, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) {
        reject(new Error(message.error.message));
      } else {
        resolvePending(message.result);
      }
    }

    if (message.method === "Runtime.exceptionThrown") {
      logs.push(`exception: ${message.params.exceptionDetails.text}`);
    }

    if (message.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(message.params.type)) {
      logs.push(
        `${message.params.type}: ${message.params.args
          .map((arg) => arg.value || arg.description || "")
          .join(" ")}`
      );
    }

    const eventWaiters = events.get(message.method) || [];
    eventWaiters.splice(0).forEach((resolveEvent) => resolveEvent(message.params));
  });

  const opened = new Promise((resolveOpen, rejectOpen) => {
    socket.addEventListener("open", resolveOpen, { once: true });
    socket.addEventListener("error", rejectOpen, { once: true });
  });

  const send = async (method, params = {}) => {
    await opened;
    id += 1;
    socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolvePending, reject) => {
      pending.set(id, { resolve: resolvePending, reject });
    });
  };

  const waitEvent = (method, timeout = 10000) =>
    new Promise((resolveEvent, rejectEvent) => {
      const timer = setTimeout(() => rejectEvent(new Error(`Timed out waiting for ${method}`)), timeout);
      const wrappedResolve = (params) => {
        clearTimeout(timer);
        resolveEvent(params);
      };
      events.set(method, [...(events.get(method) || []), wrappedResolve]);
    });

  return { logs, send, socket, waitEvent };
}

async function evaluate(send, expression) {
  const result = await send("Runtime.evaluate", {
    awaitPromise: true,
    expression,
    returnByValue: true
  });

  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text);
  }

  return result.result.value;
}

async function capture(send, name) {
  const screenshot = await send("Page.captureScreenshot", {
    captureBeyondViewport: true,
    format: "png",
    fromSurface: true
  });
  const filePath = resolve(screenshotDir, name);
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, Buffer.from(screenshot.data, "base64"));
  return filePath;
}

async function verifyViewport(client, viewport, name) {
  const { send, waitEvent } = client;
  await send("Emulation.setDeviceMetricsOverride", {
    deviceScaleFactor: viewport.deviceScaleFactor,
    height: viewport.height,
    mobile: viewport.mobile,
    width: viewport.width
  });

  const loaded = waitEvent("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded;
  await delay(3800);

  const bodyLength = await evaluate(send, "document.body.innerText.trim().length");
  const overlay = await evaluate(
    send,
    "document.querySelector('.vite-error-overlay, #webpack-dev-server-client-overlay, [data-nextjs-dialog]') ? 'ERROR_OVERLAY' : 'OK'"
  );
  const heroText = await evaluate(send, "document.body.innerText.includes('Welcome to DevVerse')");
  const controls = await evaluate(
    send,
    `Array.from(document.querySelectorAll('button,a,input')).map((element) => ({
      tag: element.tagName,
      text: element.innerText || element.value || element.placeholder || element.getAttribute('aria-label') || '',
      visible: Boolean(element.offsetWidth || element.offsetHeight || element.getClientRects().length)
    })).filter((element) => element.visible).slice(0, 18)`
  );
  const canvasPixels = await evaluate(
    send,
    `(() => {
      const canvas = document.querySelector('canvas');
      if (!canvas) return { found: false };
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) return { found: true, width: canvas.width, height: canvas.height, sampleSum: 0 };
      const pixels = new Uint8Array(4);
      let sampleSum = 0;
      const points = [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75], [0.5, 0.25], [0.25, 0.65]];
      points.forEach(([x, y]) => {
        gl.readPixels(Math.floor(canvas.width * x), Math.floor(canvas.height * y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        sampleSum += pixels[0] + pixels[1] + pixels[2] + pixels[3];
      });
      return { found: true, width: canvas.width, height: canvas.height, sampleSum };
    })()`
  );
  const screenshotPath = await capture(send, `devverse-${name}.png`);

  return {
    bodyLength,
    canvasPixels,
    controls,
    heroText,
    overlay,
    screenshotPath,
    viewport: name
  };
}

async function verifyChat(send) {
  await evaluate(
    send,
    `Array.from(document.querySelectorAll('button')).find((button) => button.innerText.includes('Ask AI'))?.click()`
  );
  await delay(400);
  await evaluate(
    send,
    `Array.from(document.querySelectorAll('button')).find((button) => button.innerText.includes('Explain his projects'))?.click()`
  );
  await delay(1200);

  return evaluate(
    send,
    "document.body.innerText.includes('AI Resume Analyzer') && document.body.innerText.includes('Stock Predictor AI') && document.body.innerText.includes('PyPacman')"
  );
}

const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--no-proxy-server",
    "--proxy-server=direct://",
    "--proxy-bypass-list=*",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "about:blank"
  ],
  { stdio: "ignore" }
);

try {
  const webSocketUrl = await waitForDebugger();
  const client = connect(webSocketUrl);
  await client.send("Runtime.enable");
  await client.send("Page.enable");

  const desktop = await verifyViewport(
    client,
    { deviceScaleFactor: 1, height: 1000, mobile: false, width: 1440 },
    "desktop"
  );
  const mobile = await verifyViewport(
    client,
    { deviceScaleFactor: 2, height: 844, mobile: true, width: 390 },
    "mobile"
  );
  const chatOk = await verifyChat(client.send);

  const failures = [];
  [desktop, mobile].forEach((result) => {
    if (result.bodyLength < 200) failures.push(`${result.viewport}: page body is too small`);
    if (result.overlay !== "OK") failures.push(`${result.viewport}: framework error overlay detected`);
    if (!result.heroText) failures.push(`${result.viewport}: hero text missing`);
    if (!result.canvasPixels.found) failures.push(`${result.viewport}: WebGL canvas missing`);
    if (result.canvasPixels.sampleSum <= 0) failures.push(`${result.viewport}: canvas pixel sample is blank`);
  });
  if (!chatOk) failures.push("chatbot did not return the project context");
  if (client.logs.length) failures.push(`console issues: ${client.logs.join(" | ")}`);

  console.log(JSON.stringify({ chatOk, desktop, mobile }, null, 2));

  if (failures.length) {
    throw new Error(failures.join("; "));
  }
} finally {
  chrome.kill();
}
