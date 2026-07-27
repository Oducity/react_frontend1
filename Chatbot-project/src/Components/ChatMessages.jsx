import { ChatMessage } from "./ChatMessage";
import { useEffect, useRef } from "react";
import "./ChatMessages.css";

function ChatMessages({ chatMessages }) {
  // Applying react hooks (React.useRef) and save it to the chatMessagesRef variable to help reference the chat messages container div element
  const chatMessagesRef = useRef(null);
  // Applying react hooks (React.useEffect) to the chatMessages array variable passed as a prop from the App function
  // To help auto scroll to the bottom of the chat messages container when a new message is added to the chatMessages array variable
  useEffect(() => {
    // Save the chat messages container div element to the containerElem variable
    const containerElem = chatMessagesRef.current;
    // Check if the chat messages container div element is not null
    // Set the scrollTop property to the scrollHeight property of the chat messages container div element
    containerElem && (containerElem.scrollTop = containerElem.scrollHeight);
  }, [chatMessages]);
  // The following adds message and user to the array variable above
  // and systematically generate unique id to each array added
  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;
