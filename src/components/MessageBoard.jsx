import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (messageText.trim() === "") {
      return;
    }

    const newMessage = {
      id: Date.now(),
      text: messageText,
    };

    setMessages([...messages, newMessage]);
    setMessageText("");
  };
  const handleDelete = (id) => {
    setMessages(messages.filter((message) => message.id !== id));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((message) => (
          <div key={message.id} className="message">
            <h2>{message.text}</h2>

            <button
              className="delete-button"
              onClick={() => handleDelete(message.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default MessageBoard;
