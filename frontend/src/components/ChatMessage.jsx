function ChatMessage({ messages }) {
  return (
    <div className="chat-container">
      {messages.map((message, index) => (
        <div
          key={index}
          className={
            message.role === "user"
              ? "chat-message user-message"
              : "chat-message"
          }
        >
          <p>{message.content}</p>
        </div>
      ))}
    </div>
  );
}

export default ChatMessage;
