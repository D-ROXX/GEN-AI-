// src/App.jsx

import { useState } from 'react';
import Hero from './components/Hero';
import Results from './components/Results';
import ChatButton from './components/ChatButton';
import Chat from './components/Chat';

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleAnalyze = ({ inputText, selectedFile }) => {
    if (!inputText && !selectedFile) {
      return; // Exit if there's no input
    }

    setIsLoading(true);
    setAnalysisResult(null);
    setError(null);

    // This simulates the analysis process.
    // It works for both text and file uploads for testing purposes.
    console.log("Simulating analysis for:", selectedFile ? selectedFile.name : "pasted text");
    setTimeout(() => {
      const mockData = {
        summary: `This is a simulated analysis for ${selectedFile ? selectedFile.name : "the pasted text"}.`,
        keyClauses: [
          { title: 'Feature:', detail: 'File upload is now working on the frontend.' },
          { title: 'Next Step:', detail: 'Update the backend to process the uploaded file.' },
        ],
      };
      setAnalysisResult(mockData);
      setIsLoading(false);
    }, 2000);

    // NOTE: The real 'fetch' call to your backend would go here once it's ready.
    // The logic for handling FormData vs. JSON would be inside this function,
    // just like we had before.
  };

  return (
    <div className="App">
      <Hero onAnalyze={handleAnalyze} isLoading={isLoading} />

      {isLoading && <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Analyzing, please wait...</p>}
      {error && <p style={{ textAlign: 'center', color: 'red', fontSize: '1.2rem' }}>{error}</p>}
      {analysisResult && <Results result={analysisResult} />}

      <ChatButton onClick={() => setIsChatOpen(true)} />
      {isChatOpen && <Chat onClose={() => setIsChatOpen(false)} />}
    </div>
  );
}

export default App;