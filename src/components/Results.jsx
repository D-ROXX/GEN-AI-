// src/components/Results.jsx

import React from 'react';
import './Results.css';

// The component now accepts a 'result' prop containing the AI data
const Results = ({ result }) => {
  return (
    <div className="results-container">
      <h2 className="results-title">Analysis Results</h2>

      <div className="summary-card">
        <h3>Overall Summary</h3>
        <p>{result.summary}</p> {/* Display the summary from props */}
      </div>

      <h3 className="clauses-title">Key Clauses Identified</h3>
      <div className="key-clauses-grid">
        {/* Loop over the keyClauses from props and create a card for each one */}
        {result.keyClauses.map((clause, index) => (
          <div className="result-card" key={index}>
            <h4>{clause.title}</h4>
            <p>{clause.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Results;