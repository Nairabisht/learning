import React, { useState } from "react";
import InputComponent from "./input";
import DisplayComponent from "./display";

const ParentComponent = () => {
  const [sharedText, setSharedText] = useState(""); // Shared state for the text

  const handleSendText = (text) => {
    setSharedText(text); // Update the shared state when text is sent
  };

  return (
    <div>
      <h2>Communication</h2>
      {/* Pass the send function and current text to the InputComponent */}
      <InputComponent sendText={handleSendText} />
      {/* Pass the shared text to DisplayComponent */}
      <DisplayComponent sharedText={sharedText} />
    </div>
  );
};

export default ParentComponent;
