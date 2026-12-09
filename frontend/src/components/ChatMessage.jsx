function ChatMessage({ messages, isLoading }) {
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

      {isLoading && (
        <div className="chat-message">
          <p>AI is typing...</p>
        </div>
      )}
    </div>
  );
}

export default ChatMessage;
