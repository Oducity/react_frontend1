import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import "./ChatMessage.css";

export function ChatMessage({ message, sender }) {
  // Two conditioner statements in the return function
  // which check wether it's the robot or the user
  // and return the corresponding image and the message.
  return (
    <div className={`chat-message-${sender}`}>
      {sender === "robot" && (
        <img src={RobotProfileImage} className="message-image" />
      )}
      <p className="message-text">{message}</p>
      {sender === "user" && (
        <img src={UserProfileImage} className="message-image" />
      )}
    </div>
  );
}
