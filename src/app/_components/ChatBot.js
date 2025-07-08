'use client';

import { useState } from 'react';

export default function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      if (data.reply) {
        const botMessage = { role: 'bot', content: data.reply };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        console.error('No reply in response:', data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px' }}>
      {isOpen ? (
        <div style={{ width: '300px', backgroundColor: 'white', border: '1px solid #ccc', padding: '10px' }}>
          <div>
            <strong>Chat</strong>
            <button onClick={() => setIsOpen(false)} style={{ float: 'right' }}>Close</button>
          </div>
          <div style={{ height: '200px', overflowY: 'scroll', margin: '10px 0' }}>
            {messages.map((msg, index) => (
              <div key={index} style={{ textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                <p><strong>{msg.role === 'user' ? 'You' : 'Bot'}:</strong> {msg.content}</p>
              </div>
            ))}
          </div>
          <div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message"
              style={{ width: '70%' }}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)}>Chat</button>
      )}
    </div>
  );
}
