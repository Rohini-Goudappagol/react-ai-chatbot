import axios from "axios";

export const sendMessage = async (messages) => {
  const response = await axios.post("http://localhost:5000/api/chat", {
    messages: messages,
  });
  return response.data;
};
