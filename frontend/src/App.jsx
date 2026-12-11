import ChatHeader from "./components/ChatHeader";
import ChatInput from "./components/ChatInput";
import ChatMessage from "./components/ChatMessage";
import "./App.css";
import { useState } from "react";
import { sendMessage } from "./services/chatService";

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text) => {
    try {
      const newMessage = {
        role: "user",
        content: text,
      };
      const updatedMessages = [...messages, newMessage];

      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setIsLoading(true);

      //const reply = await sendMessage(updatedMessages);
      const assistantMessage = {
        role: "assistant",
        content: "",
      };

      setMessages((prevMessages) => [...prevMessages, assistantMessage]);
      await sendMessage(updatedMessages, (chunk) => {
        setMessages((prevMessages) =>
          prevMessages.map((message, index) =>
            index === prevMessages.length - 1
              ? { ...message, content: message.content + chunk }
              : message,
          ),
        );
      });
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Chat error:", error);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          role: "assistant",
          content: "Something went wrong. Please try again.",
        },
      ]);
    }
  };
  const handleClear = () => {
    setMessages([]);
  };
  return (
    <div className="app-container">
      <ChatHeader onClearChat={handleClear} />
      <ChatMessage messages={messages} isLoading={isLoading} />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}

export default App;
