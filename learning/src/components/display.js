import React from "react";

const DisplayComponent = ({ sharedText }) => {
  return (
    <div style={styles.container}>
      <h3 style={styles.header}>Display Component</h3>
      <div style={styles.textWrapper}>
        {sharedText ? sharedText : "No text sent yet..."}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    margin: "20px 0",
    maxWidth: "600px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  header: {
    margin: "0 0 10px",
    color: "#333",
  },
  textWrapper: {
    padding: "10px",
    borderRadius: "4px",
    backgroundColor: "#e9ecef",
    color: "#555",
    fontSize: "16px",
  },
};

export default DisplayComponent;
