import React, { useState } from "react";
import "@fontsource/poppins";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "👋 Hey there! I’m MindCare — your friendly mental wellness bot. How are you feeling today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = { from: "user", text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput(""); // ✅ clears input immediately
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: data.reply || "🤔 Hmm, I didn’t quite get that." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "⚠️ Server connection failed." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-[Poppins]">
      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className="bg-[#5865F2] hover:bg-[#4752C4] text-white p-4 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-300"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="w-96 h-[28rem] bg-[#2f3136] shadow-2xl rounded-2xl flex flex-col overflow-hidden border border-[#202225] animate-slideUp">
          {/* Header */}
          <div className="bg-[#202225] text-white text-center py-3 px-4 font-semibold text-lg shadow flex justify-between items-center">
            <span>🌙 MindCare Bot</span>
            <button
              onClick={toggleChat}
              className="text-gray-400 hover:text-red-400 transition-all duration-200"
            >
              ✖
            </button>
          </div>

          {/* Messages Section */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#2f3136] text-gray-200 text-sm leading-relaxed scrollbar-thin scrollbar-thumb-[#202225]">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.from === "bot" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`p-3 rounded-xl max-w-[75%] shadow-md ${
                    msg.from === "bot"
                      ? "bg-[#36393f] text-gray-100 rounded-bl-none"
                      : "bg-[#5865F2] text-white rounded-br-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-center gap-1 text-gray-400 text-sm italic">
                <span className="animate-dotFlash">•</span>
                <span className="animate-dotFlash [animation-delay:0.2s]">•</span>
                <span className="animate-dotFlash [animation-delay:0.4s]">•</span>
                <span> MindCare is typing...</span>
              </div>
            )}
          </div>

          {/* Input Section */}
          <div className="flex bg-[#40444b] p-3 border-t border-[#202225]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Message MindCare..."
              className="flex-1 bg-[#40444b] text-white placeholder-gray-400 text-sm outline-none px-3"
            />
            <button
              onClick={handleSend}
              className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
