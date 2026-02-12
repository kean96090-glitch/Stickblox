
import React, { useState, useEffect, useRef } from 'react';

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isSystem?: boolean;
}

export const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'System', text: 'Welcome to StickBlox!', isSystem: true }
  ]);
  const [inputText, setInputText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'Me',
      text: inputText.trim()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    
    // Simulate reply
    if (Math.random() > 0.7) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          sender: 'Player_' + Math.floor(Math.random() * 100),
          text: ['Hello!', 'Nice moves!', 'Anyone want to race?', 'Lag?'][Math.floor(Math.random() * 4)]
        }]);
      }, 1000 + Math.random() * 2000);
    }
  };

  return (
    <div className={`absolute top-4 left-4 z-40 transition-all duration-300 ${isOpen ? 'w-80 h-64' : 'w-80 h-12'}`}>
      <div className="bg-black/60 backdrop-blur-md rounded-lg border border-white/10 overflow-hidden flex flex-col h-full shadow-lg">
        {/* Toggle / Header */}
        <div 
          className="p-2 bg-white/10 cursor-pointer flex justify-between items-center text-white/90 text-sm font-bold select-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>Chat {messages.length > 0 && `(${messages.length})`}</span>
          <span className="text-xs text-white/50">{isOpen ? '▼' : '▲'}</span>
        </div>

        {/* Messages Area */}
        {isOpen && (
          <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin scrollbar-thumb-white/20">
            {messages.map((msg) => (
              <div key={msg.id} className="text-sm break-words">
                <span className={`${msg.isSystem ? 'text-yellow-400' : 'text-blue-300'} font-bold`}>
                  {msg.sender}:
                </span>
                <span className="text-white ml-1">{msg.text}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Area */}
        {isOpen && (
          <form onSubmit={handleSend} className="p-2 bg-white/5 border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-black/40 border border-white/20 rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-blue-500"
              onKeyDown={(e) => e.stopPropagation()} // Prevent WASD triggering game movement
            />
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1 rounded font-bold transition-colors"
            >
              Send
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
    