import React, { useState } from 'react';
import { Send, Paperclip } from 'lucide-react';
import './ChatInput.css';

export const ChatInput = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="chat-input-container glass" onSubmit={handleSubmit}>
      <button type="button" className="icon-btn attachment-btn" title="Attach file">
        <Paperclip size={20} />
      </button>
      <textarea
        className="chat-textarea"
        placeholder="Type your symptoms or health questions here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        rows="1"
        disabled={isLoading}
      />
      <button 
        type="submit" 
        className={`icon-btn send-btn ${message.trim() ? 'active' : ''}`}
        disabled={!message.trim() || isLoading}
      >
        <Send size={20} />
      </button>
    </form>
  );
};
