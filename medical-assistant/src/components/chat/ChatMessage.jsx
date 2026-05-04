import React from 'react';
import { Bot, User } from 'lucide-react';
import './ChatMessage.css';

export const ChatMessage = ({ message, isAI }) => {
  return (
    <div className={`chat-message ${isAI ? 'ai-message' : 'user-message'}`}>
      <div className="message-avatar">
        {isAI ? <Bot size={20} /> : <User size={20} />}
      </div>
      <div className="message-content">
        <p>{message}</p>
      </div>
    </div>
  );
};
