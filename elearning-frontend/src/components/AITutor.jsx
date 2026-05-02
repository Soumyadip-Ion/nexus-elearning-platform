import React, { useState } from 'react';
import axios from 'axios';

const AITutor = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false); // To handle "Thinking..." state

  const askAI = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse(''); // Clear old response for a fresh start
    try {
      const res = await axios.post('http://localhost:5000/api/ai/ask', { prompt: input });
      setResponse(res.data.answer);
    } catch (err) {
      setResponse("AI is sleeping. Check your API key or backend model settings!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000 }}>
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: '60px', 
          height: '60px', 
          borderRadius: '50%', 
          backgroundColor: '#3b82f6', 
          color: 'white', 
          border: 'none', 
          cursor: 'pointer', 
          fontSize: '24px',
          boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? '✖' : '🤖'}
      </button>

      {/* AI Tutor Chat Window */}
      {isOpen && (
        <div style={{ 
          position: 'absolute', 
          bottom: '80px', 
          right: '0', 
          width: '320px', 
          background: 'white', 
          border: '1px solid #e2e8f0', 
          borderRadius: '16px', 
          padding: '20px', 
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <span style={{ fontSize: '20px' }}>🤖</span>
            <h4 style={{ margin: 0, color: '#1e293b', fontSize: '16px', fontWeight: '700' }}>Nexus AI Tutor</h4>
          </div>

          <textarea 
            placeholder="Ask a doubt (e.g., How does JWT work?)..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            style={{ 
              width: '100%', 
              height: '90px', 
              padding: '12px', 
              borderRadius: '10px', 
              border: '1px solid #cbd5e1',
              fontSize: '14px',
              resize: 'none',
              outline: 'none',
              boxSizing: 'border-box',
              fontFamily: 'inherit'
            }}
          />

          <button 
            onClick={askAI} 
            disabled={loading}
            style={{ 
              width: '100%', 
              marginTop: '12px', 
              padding: '12px', 
              background: loading ? '#94a3b8' : '#3b82f6', 
              color: 'white', 
              border: 'none', 
              borderRadius: '10px', 
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Thinking...' : 'Solve Doubt'}
          </button>

          {/* FIXED SCROLLABLE RESPONSE AREA */}
          {response && (
            <div style={{ 
              marginTop: '15px', 
              fontSize: '13px', 
              color: '#334155', 
              backgroundColor: '#f8fafc', 
              padding: '12px', 
              borderRadius: '10px',
              border: '1px solid #e2e8f0',
              maxHeight: '220px', // Limits the size so it doesn't break the UI
              overflowY: 'auto',   // Enables the scrollbar for long answers
              lineHeight: '1.5',
              textAlign: 'left'
            }}>
              <strong style={{ display: 'block', marginBottom: '5px', color: '#3b82f6' }}>Response:</strong>
              {response}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AITutor;