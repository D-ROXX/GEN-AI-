// src/components/Chat.jsx
import React, { useState, useEffect, useRef } from 'react';
import './Chat.css';

const Chat = ({ onClose }) => {
  // State to hold all the messages in the conversation
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! How can I help you clarify this document?' }
  ]);
  
  // State for the user's current input
  const [currentMessage, setCurrentMessage] = useState('');
  
  // A ref to the message container to auto-scroll to the bottom
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Auto-scroll whenever a new message is added
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Function to handle sending a message
  const handleSendMessage = (e) => {
    e.preventDefault(); // Prevents the page from reloading on form submission
    const userMessage = currentMessage.trim();
    if (!userMessage) return; // Don't send empty messages

    // Add the user's message to the conversation
    const newMessages = [...messages, { sender: 'user', text: userMessage }];
    setMessages(newMessages);
    setCurrentMessage(''); // Clear the input field

    // Simulate the AI's response after a short delay
    setTimeout(() => {
      const aiResponse = { sender: 'ai', text: "That's a great question. I am currently a demo, but soon I'll be able to answer that!" };
      setMessages(prevMessages => [...prevMessages, aiResponse]);
    }, 1000);
  };

  return (
    <div className="chat-modal-overlay">
      <div className="chat-window">
        <div className="chat-header">
          <h3>Ask a Follow-up Question</h3>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        <div className="chat-messages">
          {/* Dynamically render messages from state */}
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender === 'ai' ? 'ai-message' : 'user-message'}`}>
              <p>{msg.text}</p>
            </div>
          ))}
          <div ref={messagesEndRef} /> {/* This empty div is our scroll target */}
        </div>
        <form className="chat-input-form" onSubmit={handleSendMessage}>
          <input 
            type="text" 
            placeholder="Type your message..." 
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Chat;