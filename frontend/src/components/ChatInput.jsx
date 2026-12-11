import { useState } from "react";

function ChatInput({ onSendMessage , isLoading}) {
  const [text, setText] = useState("");
  return (
    <div className="chat-input">
      <input
        type="text"
        placeholder="Ask me anything..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {text.trim() && <button
       disabled={isLoading}
        style={{
    opacity: isLoading ? 0.5 : 1,
    cursor: isLoading ? "not-allowed" : "pointer",
  }}
        onClick={() => {
          onSendMessage(text);
          setText("");
        }}
      >
        Send
      </button>}
    </div>
  );
}
export default ChatInput;
