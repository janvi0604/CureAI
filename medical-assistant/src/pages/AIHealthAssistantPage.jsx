import React, { useState, useRef, useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';
import { ChatMessage } from '../components/chat/ChatMessage';
import { ChatInput } from '../components/chat/ChatInput';
import { SuggestionChips } from '../components/chat/SuggestionChips';
import './AIHealthAssistantPage.css';

export const AIHealthAssistantPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Health Assistant. I can help provide preliminary information about symptoms, general health advice, and guide you to the right specialists. How can I help you today?",
      isAI: true
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text) => {
    // Add user message
    const newUserMessage = { id: Date.now(), text, isAI: false };
    setMessages(prev => [...prev, newUserMessage]);
    
    // Fetch AI response from backend
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();
      
      const aiResponse = {
        id: Date.now() + 1,
        text: data.reply || "I'm sorry, I encountered an error. Please try again.",
        isAI: true
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorResponse = {
        id: Date.now() + 1,
        text: "I'm sorry, I'm having trouble connecting to my brain. Please make sure the backend is running.",
        isAI: true
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ai-assistant-page bg-color">
      <div className="container chat-container">
        <div className="chat-layout">
          
          <main className="chat-main-area">
            <div className="chat-header">
              <h2>AI Health Assistant</h2>
              <p>Powered by advanced healthcare AI</p>
            </div>
            
            <div className="chat-messages-area">
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg.text} isAI={msg.isAI} />
              ))}
              {isLoading && (
                <div className="chat-message ai-message loading-indicator">
                  <div className="typing-dots">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
              {messages.length === 1 && (
                <SuggestionChips onSelect={handleSendMessage} />
              )}
              <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
              
              <div className="medical-disclaimer">
                <ShieldAlert size={14} className="disclaimer-icon" />
                <p>
                  <strong>Disclaimer:</strong> This AI assistant provides general information only and is not a substitute for professional medical advice, diagnosis, or treatment. In a medical emergency, please call your local emergency services immediately.
                </p>
              </div>
            </div>
          </main>
          
        </div>
      </div>
    </div>
  );
};
