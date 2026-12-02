import { useState } from "react";

function ChatInput({ onSendMessage }) {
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
