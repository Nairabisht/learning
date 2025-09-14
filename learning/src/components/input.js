import React, { useState } from "react";

const InputComponent = ({ sendText }) => {
  const [text, setText] = useState(""); 

  const handleChange = (e) => {
    setText(e.target.value); 
  };

  const handleSend = () => {
    if (text.trim()) {
      sendText(text.trim()); 
      setText(""); 
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.header}>Input Component</h3>
      <div style={styles.inputWrapper}>
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Type something..."
          style={styles.input}
        />
        <button onClick={handleSend} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    color:"black",
    border: "1px solid #ddd",
    borderRadius: "8px",
    margin: "20px 0",
    maxWidth: "600px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  header: {
    margin: "0 0 10px",
    color: "#333",
  },
  inputWrapper: {
    display: "flex",
    alignItems: "center",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 15px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default InputComponent;
