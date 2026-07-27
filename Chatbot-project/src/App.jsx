import { useState } from "react";
import { ChatInput } from "./Components/ChatInput";
import ChatMessages from "./Components/ChatMessages";

import "./App.css";

function App() {
  // Convert array to react State using React.useState().
  // This also destructured the array and assigned the first and second values
  // of each array in the list to the chatMessages and setChatMessages variables
  const [chatMessages, setChatMessages] = useState([
    {
      message:
        "Hello! I am a chatbot. I can only do today's date, flip the coin and role a dice. Let's get started!",
      sender: "robot",
      id: crypto.randomUUID(),
    },
  ]);

  // useState gives the following two values: array[0], and array[1]
  // ===============================================================

  //const chatMessages = array[0];     // The current data
  //const setChatMessages = array[1];    // Updater function which update the data and html

  //const [chatMessages, setChatMessages] = array;       // Array destructuring (same as the commented two lines of code above)

  return (
    <div className="chat-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
