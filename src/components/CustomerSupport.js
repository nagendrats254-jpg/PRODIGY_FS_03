import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const CustomerSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ text: "Hi! How can we help you today?", isBot: true }]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages([...messages, { text: input, isBot: false }]);
    setInput('');

    // Simulate bot reply
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "Thanks for reaching out! Our team will get back to you shortly.", isBot: true }]);
    }, 1000);
  };

  return (
    <div className="customer-support-wrapper">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h4>Local Harvest Support</h4>
            <button onClick={() => setIsOpen(false)}><X size={18} /></button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-message ${msg.isBot ? 'bot' : 'user'}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="chat-input-area">
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit"><Send size={18} /></button>
          </form>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default CustomerSupport;
