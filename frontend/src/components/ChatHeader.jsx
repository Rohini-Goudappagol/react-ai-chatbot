function ChatHeader({onClearChat}) {
  return (
    <header className="chat-header">
      <div className="header-left">
        <div className="ai-logo">AI</div>

        <div>
          <h2>AI Assistant</h2>
          <span className="status">● Online</span>
        </div>
      </div>

      <button className="clear-button" onClick={onClearChat}>
        Clear Chat
      </button>
    </header>
  );
}

export default ChatHeader;