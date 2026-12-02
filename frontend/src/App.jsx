import ChatHeader from "./components/ChatHeader";
import ChatInput from "./components/ChatInput";
import ChatMessage from "./components/ChatMessage";
import './App.css';
import { useState } from "react";

function App() {
  const[messages, setMessages] = useState([]);

  const handleSendMessage = (text) => {
  const newMessage = {
    role: "user",
    content: text,
  };

  setMessages([...messages, newMessage]);
};
  const handleClear = () => {
    setMessages([]);
  }
  return (
    <div className="app-container">
      <ChatHeader onClearChat={handleClear}/>
      <ChatMessage messages={messages}/>
      <ChatInput onSendMessage={handleSendMessage}/>
    </div>
  );
}

export default App;