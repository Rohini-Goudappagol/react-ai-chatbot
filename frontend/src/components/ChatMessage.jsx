function ChatMessage({ messages, isLoading }) {

  const lastMessage = messages[messages.length - 1];

const isAssistantTyping = isLoading && lastMessage?.content === "";

  return (
    <div className="chat-container">

      {messages
      .filter((message)=>message.role === 'user' || message.content !== "")
      .map((message, index) => (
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

      {isAssistantTyping && (
        <div className="chat-message">
          <p>AI is typing...</p>
        </div>
      )}
    </div>
  );
}

export default ChatMessage;
