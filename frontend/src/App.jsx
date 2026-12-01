import ChatHeader from "./components/ChatHeader";
import ChatInput from "./components/ChatInput";
import ChatMessage from "./components/ChatMessage";
import './App.css';

function App() {
  return (
    <div className="app-container">
      <ChatHeader/>
      <ChatMessage/>
      <ChatInput/>
    </div>
  );
}

export default App;