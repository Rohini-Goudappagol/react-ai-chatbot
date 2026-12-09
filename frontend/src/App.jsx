import ChatHeader from "./components/ChatHeader";
import ChatInput from "./components/ChatInput";
import ChatMessage from "./components/ChatMessage";
import './App.css';
import { useState } from "react";
import { sendMessage } from "./services/chatService";

function App() {
  const[messages, setMessages] = useState([]);

  const handleSendMessage = async (text) => {
  const newMessage = {
    role: "user",
    content: text,
  };
  const reply = await sendMessage(text);

  const assistantMessage = {
  role: "assistant",
  content: reply,
  };
  setMessages((prevMessages) => [
    ...prevMessages,
    newMessage,
    assistantMessage
  ]);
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