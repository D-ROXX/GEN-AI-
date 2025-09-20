// src/components/Hero.jsx

import React, { useState } from 'react';
import './Hero.css';

const Hero = ({ onAnalyze, isLoading }) => {
  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null); // NEW: State for the uploaded file

  const handleTextChange = (event) => {
    setInputText(event.target.value);
    if (selectedFile) setSelectedFile(null); // Clear file if user types
  };

  // NEW: Handler for the file input
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      if (inputText) setInputText(''); // Clear text if user uploads
    }
  };

  const handleAnalyzeClick = () => {
    // Pass both text and file up to the parent
    onAnalyze({ inputText, selectedFile });
  };

  return (
    <div className="hero-container">
      <h1 className="hero-title">Demystify Your Legal Documents</h1>
      <p className="hero-subtitle">
        Paste text directly or upload a document to get a clear, simple summary.
      </p>
      <div className="input-area">
        <textarea
          className="hero-textarea"
          placeholder="Paste your legal document here..."
          value={inputText}
          onChange={handleTextChange}
          disabled={!!selectedFile} // Disable textarea if a file is selected
        ></textarea>

        <p className="divider-text">OR</p>

        {/* NEW: File Upload Section */}
        <div className="upload-section">
          <label htmlFor="file-upload" className="upload-label">
            Choose a File
          </label>
          <input
            id="file-upload"
            type="file"
            className="upload-input"
            onChange={handleFileChange}
            accept=".txt,.pdf,.docx" // Specify acceptable file types
          />
          {selectedFile && <p className="file-name">{selectedFile.name}</p>}
        </div>

        <button
          className="hero-button"
          onClick={handleAnalyzeClick}
          disabled={isLoading || (!inputText && !selectedFile)} // Disable if no input
        >
          {isLoading ? 'Analyzing...' : 'Analyze Document'}
        </button>
      </div>
    </div>
  );
};

export default Hero;