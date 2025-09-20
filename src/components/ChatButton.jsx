// src/components/ChatButton.jsx
import React from 'react';
import './ChatButton.css';

// This component receives an 'onClick' function as a prop
const ChatButton = ({ onClick }) => {
  return (
    <button className="chat-fab" onClick={onClick} aria-label="Open chat">
      💬
    </button>
  );
};

export default ChatButton;