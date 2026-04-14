import { useEffect, useRef, useState } from "react";

const tile = 22;
const map = [
  "###############",
  "#.............#",
  "#.###.###.###.#",
  "#.............#",
  "#.##.#.#.#.##.#",
  "#....#...#....#",
  "####.#.#.#.####",
  "#.............#",
  "#.###.###.###.#",
  "#.............#",
  "###############"
];

const directions = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};

function canMove(position, direction) {
  const nextX = position.x + direction.x;
  const nextY = position.y + direction.y;
  return map[nextY]?.[nextX] !== "#";
}

export default function PacmanCanvas() {
  const canvasRef = useRef(null);
  const directionRef = useRef(directions.ArrowRight);
  const positionRef = useRef({ x: 1, y: 1 });
  const pelletsRef = useRef(new Set());
  const ghostRef = useRef({ x: 12, y: 8, step: 1 });
  const [score, setScore] = useState(0);

  useEffect(() => {
    pelletsRef.current = new Set();
    map.forEach((row, y) => {
      row.split("").forEach((cell, x) => {
        if (cell === ".") pelletsRef.current.add(`${x},${y}`);
      });
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (directions[event.key]) {
        event.preventDefault();
        directionRef.current = directions[event.key];
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let animationFrame;
    let lastMove = 0;

    const draw = (time) => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#05060f";
      context.fillRect(0, 0, canvas.width, canvas.height);

      map.forEach((row, y) => {
        row.split("").forEach((cell, x) => {
          if (cell === "#") {
            context.fillStyle = "rgba(0, 229, 255, 0.18)";
            context.strokeStyle = "rgba(0, 229, 255, 0.7)";
            context.lineWidth = 2;
            context.fillRect(x * tile, y * tile, tile, tile);
            context.strokeRect(x * tile + 2, y * tile + 2, tile - 4, tile - 4);
          }
        });
      });

      context.fillStyle = "#ffef5a";
      pelletsRef.current.forEach((key) => {
        const [x, y] = key.split(",").map(Number);
        context.beginPath();
        context.arc(x * tile + tile / 2, y * tile + tile / 2, 3, 0, Math.PI * 2);
        context.fill();
      });

      if (time - lastMove > 145) {
        const position = positionRef.current;
        const direction = directionRef.current;
        if (canMove(position, direction)) {
          positionRef.current = { x: position.x + direction.x, y: position.y + direction.y };
        }

        const pelletKey = `${positionRef.current.x},${positionRef.current.y}`;
        if (pelletsRef.current.delete(pelletKey)) {
          setScore((value) => value + 10);
        }

        const ghost = ghostRef.current;
        const ghostDirection = { x: ghost.step, y: 0 };
        if (!canMove(ghost, ghostDirection)) {
          ghost.step *= -1;
        } else {
          ghost.x += ghost.step;
        }

        lastMove = time;
      }

      const player = positionRef.current;
      context.fillStyle = "#ffef5a";
      context.beginPath();
      context.arc(player.x * tile + tile / 2, player.y * tile + tile / 2, tile * 0.38, 0.2 * Math.PI, 1.8 * Math.PI);
      context.lineTo(player.x * tile + tile / 2, player.y * tile + tile / 2);
      context.fill();

      const ghost = ghostRef.current;
      context.fillStyle = "#ff3df2";
      context.beginPath();
      context.arc(ghost.x * tile + tile / 2, ghost.y * tile + tile / 2, tile * 0.36, Math.PI, 0);
      context.lineTo(ghost.x * tile + tile * 0.86, ghost.y * tile + tile * 0.82);
      context.lineTo(ghost.x * tile + tile * 0.14, ghost.y * tile + tile * 0.82);
      context.closePath();
      context.fill();

      animationFrame = requestAnimationFrame(draw);
    };

    animationFrame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="rounded border border-white/10 bg-void/70 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.22em] text-yellow-200">PyPacman preview</p>
        <p className="font-display text-lg text-yellow-200">Score {score}</p>
      </div>
      <canvas
        ref={canvasRef}
        width={map[0].length * tile}
        height={map.length * tile}
        className="mx-auto aspect-[15/11] w-full max-w-[520px] rounded border border-yellow-200/20 bg-void"
        aria-label="Playable Pacman preview"
      />
      <p className="mt-3 text-center text-xs text-slate-400">Use arrow keys to move.</p>
    </div>
  );
}
