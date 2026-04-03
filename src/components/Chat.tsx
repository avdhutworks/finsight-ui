import { useState } from "react";
import { askQuestion } from "../api/api";
import Message from "./Message";

type MessageType = {
  role: "user" | "bot";
  text: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [input, setInput] = useState<string>("");

  const sendMessage = async () => {
    if (!input) return;

    const userMsg: MessageType = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const response = await askQuestion(input);

    const botMsg: MessageType = { role: "bot", text: response };
    setMessages((prev) => [...prev, botMsg]);

    setInput("");
  };

  return (
    <div className="card">
      <h2>Ask about your spending</h2>

      <div className="chat-box">
        {messages.map((msg, i) => (
          <Message key={i} role={msg.role} text={msg.text} />
        ))}
      </div>

      <div className="chat-input">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your spending..."
          rows={1}
          className="chat-textarea"
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement;
            target.style.height = "auto";
            target.style.height = target.scrollHeight + "px";
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}