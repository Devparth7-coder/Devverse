import { useRef, useState } from "react";

const starterPrompts = ["Explain his projects", "Why hire him?", "What skills stand out?"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "I am DevVerse AI. Ask me about Dev Parth's projects, skills, or hiring fit."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const sendMessage = async (content = input) => {
    const trimmed = content.trim();
    if (!trimmed || loading) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.filter((message) => message.role !== "assistant" || message.content)
        })
      });

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const data = await response.json();
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "The live AI route is not responding yet. The portfolio backend may need to be started with npm run server."
        }
      ]);
    } finally {
      setLoading(false);
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  };

  return (
    <div className="fixed bottom-28 right-4 z-50 sm:bottom-5">
      {open && (
        <section className="glass-panel mb-3 flex h-[min(72vh,590px)] w-[calc(100vw-2rem)] max-w-md flex-col rounded">
          <div className="border-b border-white/10 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-cyan">DevVerse AI</p>
            <h2 className="font-display text-xl font-black">Portfolio Guide</h2>
          </div>

          <div className="chat-scroll flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`rounded p-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto max-w-[86%] border border-cyan/30 bg-cyan/10 text-white"
                    : "mr-auto max-w-[92%] border border-white/10 bg-white/[0.07] text-slate-200"
                }`}
              >
                {message.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded border border-white/10 bg-white/[0.07] p-3 text-sm text-slate-300">
                Thinking through Dev's orbit...
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  className="rounded border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:border-cyan/50 hover:text-cyan"
                  onClick={() => sendMessage(prompt)}
                  type="button"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <input
                ref={inputRef}
                className="min-w-0 flex-1 rounded border border-white/[0.15] bg-void/80 px-3 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-cyan"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Dev..."
              />
              <button className="btn-primary px-4 py-3 text-xs" type="submit" disabled={loading}>
                Send
              </button>
            </form>
          </div>
        </section>
      )}

      <button
        className="ml-auto flex h-14 items-center gap-3 rounded border border-cyan/40 bg-cyan px-5 font-black uppercase tracking-[0.14em] text-void shadow-neon transition hover:-translate-y-1 hover:bg-white"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? "Close AI" : "Ask AI"}
      </button>
    </div>
  );
}
