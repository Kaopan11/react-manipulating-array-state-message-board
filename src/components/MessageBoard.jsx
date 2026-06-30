import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState([
    {id: 1, text: "Hello all ! This is first message."}
  ]);
  const [inputText, setInputText] = useState("");

  const handleAddMessage = () => {
    if (inputText.trim() === "") return;

    const newMessage = {
      id: Date.now(),
      text: inputText
    };
    
    setMessage([...message, newMessage]);
    setInputText("");
  };

  const handleDeleteMessage = (idToDelete) => {
    const updateMessages = message.filter((msg) => msg.id !== idToDelete);
    setMessage(updateMessages);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            type="text"
            placeholder="Enter message here"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleAddMessage}>
          Submit
        </button>
      </div>
      <div className="board">
        {message.map((msg) => (
          <div key={msg.id} className="message">
            <h1>{msg.text}</h1>
            <button className="delete-button" onClick={() => handleDeleteMessage(msg.id)}>
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;