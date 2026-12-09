import axios from "axios";

export const sendMessage = async (message) => {
  const response = await axios.post("http://localhost:5000/api/chat", {
    message: message,
  });
  return response.data;
};
