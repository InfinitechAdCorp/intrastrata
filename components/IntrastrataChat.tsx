"use client"
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, ArrowLeft } from 'lucide-react';

interface Message {
  type: 'bot' | 'user';
  text: string;
  isQuestion?: boolean;
  showBack?: boolean;
}

const IntrastrataChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'bot',
      text: 'Welcome to Intrastrata Assurance! How can I assist you today?'
    },
    {
      type: 'bot',
      text: 'What would you like to know about?',
      isQuestion: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showOptions, setShowOptions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const companyData = {
    'company profile': {
      response: `Intrastrata Assurance Corporation is one of the country's leading and oldest non-life insurance companies. We were established on September 8, 1959, formerly known as Overseas Insurance Company. In 1987, we changed our corporate name to Intrastrata while maintaining our tradition of excellent service. We have over 65 years of excellence in the industry.`
    },
    'vision & mission': {
      response: `Our Vision: Intrastrata envisions to be a premium and preferred provider of all non-life and surety services in the country. We're committed to pursuing significant growth by enhancing marketing operations, securing additional reinsurance facilities from reputable reinsurers locally and abroad, and uplifting customer service standards.`
    },
    'branches': {
      response: `We have 5 branches nationwide:\n\n📍 Head Office: 8/F 88 Corporate Center, Sedeno cor. Valero Sts., Salcedo Village, Makati City\n☎️ 8817-3031 to 34\n\n📍 Cebu Branch: 301 Colon Devt. Corp. Osmena Blvd., Cebu City\n☎️ (032) 255-8748 / (032) 255-8985\n\n📍 Dumaguete Branch: 89 Airport Road Piapi, Dumaguete City\n☎️ (035) 522-4680\n\n📍 Iloilo Branch: 13 A Tanza Timawa, Zone II, Iloilo City\n☎️ 0998-551-9389\n\n📍 Cagayan de Oro Branch: Blk. 18 Lot 6 Xavier Heights Subd. Upper Balulang, Cagayan de Oro City\n☎️ 0935-205-2120`
    },
    'contact': {
      response: `You can reach us at:\n\n📞 Phone: 8817-3031 to 34\n📠 Fax: 8817-2193\n📧 Email: marketing@intrastrata.com\n📍 Address: 8/F 88 Corporate Center, Sedeno cor. Valero Sts., Salcedo Village, Makati City\n\nOur business hours are Monday to Friday, 8:00 AM - 5:00 PM.`
    },
    'services': {
      response: `We offer comprehensive non-life insurance services including:\n\n• Property Insurance\n• Fire Insurance\n• Marine Insurance\n• Motor Vehicle Insurance\n• Personal Accident Insurance\n• Surety Bonds\n• Liability Insurance\n\nWe have proven expertise in writing policy and surety undertakings for major accounts with excellent claims processing and payment efficiency.`
    }
  };

  const quickOptions: Array<{ label: string; key: keyof typeof companyData }> = [
    { label: 'Company Profile', key: 'company profile' },
    { label: 'Vision & Mission', key: 'vision & mission' },
    { label: 'Branches', key: 'branches' },
    { label: 'Contact Us', key: 'contact' },
    { label: 'Services', key: 'services' }
  ];

  const handleOptionClick = (option: { label: string; key: keyof typeof companyData }) => {
    setMessages(prev => [...prev, { type: 'user', text: option.label }]);
    setShowOptions(false);
    
    setTimeout(() => {
      const response = companyData[option.key]?.response || "I'm sorry, I don't have information about that. Please contact us directly for more details.";
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          text: 'Is there anything else you would like to know?',
          showBack: true 
        }]);
      }, 500);
    }, 500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    setMessages(prev => [...prev, { type: 'user', text: inputValue }]);
    const userInput = inputValue.toLowerCase();
    setInputValue('');
    setShowOptions(false);

    setTimeout(() => {
      let response = "I'm sorry, I don't have information about that. Please try one of the suggested topics or contact us directly at 8817-3031 to 34.";
      
      for (const [key, data] of Object.entries(companyData)) {
        if (userInput.includes(key) || key.includes(userInput)) {
          response = data.response;
          break;
        }
      }

      setMessages(prev => [...prev, { type: 'bot', text: response }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          text: 'Is there anything else you would like to know?',
          showBack: true 
        }]);
      }, 500);
    }, 500);
  };

  const handleBackToOptions = () => {
    setShowOptions(true);
    setMessages(prev => [...prev, { 
      type: 'bot', 
      text: 'What would you like to know about?',
      isQuestion: true 
    }]);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-gradient-to-br from-slate-900 to-amber-600 hover:from-slate-800 hover:to-amber-500'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 to-amber-700 p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl">🏢</span>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg">Intrastrata Assurance</h3>
              <p className="text-amber-200 text-xs">Usually replies instantly</p>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div key={index}>
                {message.type === 'bot' ? (
                  <div className="flex gap-2 items-start">
                    <div className="w-8 h-8 bg-gradient-to-br from-slate-900 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">IA</span>
                    </div>
                    <div>
                      <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm max-w-[260px]">
                        <p className="text-gray-800 text-sm whitespace-pre-line">{message.text}</p>
                      </div>
                      
                      {message.isQuestion && showOptions && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {quickOptions.map((option, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleOptionClick(option)}
                              className="bg-white border-2 border-amber-500 text-amber-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-amber-50 transition-colors"
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {message.showBack === true && (
                        <button
                          onClick={handleBackToOptions}
                          className="mt-3 flex items-center gap-2 bg-white border-2 border-slate-700 text-slate-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-50 transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back to Options
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <div className="bg-gradient-to-r from-slate-900 to-amber-700 text-white rounded-2xl rounded-tr-sm p-3 shadow-sm max-w-[260px]">
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
              />
              <button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-slate-900 to-amber-600 text-white p-2 rounded-full hover:from-slate-800 hover:to-amber-500 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default IntrastrataChat;