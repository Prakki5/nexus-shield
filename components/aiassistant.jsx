import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Volume2, Copy, Check, Loader2, Settings, MessageCircle, Sparkles } from 'lucide-react';
import { geminiService } from '../services/geminiService';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Welcome to Nexus Shield AI! I can help you with security questions, threat analysis, and best practices. Ask me anything!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceName, setVoiceName] = useState('en-US-Casual-Female');
  const [voiceRate, setVoiceRate] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await geminiService.getChatResponse(userMessage);
      console.log('Chat response:', response);
      const botText = response.text || response;
      setMessages(prev => [...prev, { type: 'bot', text: botText }]);

      if (voiceEnabled && botText) {
        setTimeout(() => speak(botText), 500);
      }
    } catch (error) {
      console.error('Chat error details:', error);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      setMessages(prev => [...prev, { type: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const speak = async (text) => {
    setIsSpeaking(true);
    try {
      await geminiService.speakText(text, voiceName, voiceRate);
    } catch (error) {
      console.error('TTS Error:', error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const initializeVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition not supported in this browser.');
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => setIsListening(true);
    recognitionRef.current.onend = () => setIsListening(false);

    recognitionRef.current.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
    };

    recognitionRef.current.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };
  };

  useEffect(() => {
    initializeVoiceRecognition();
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) initializeVoiceRecognition();

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setInput('');
      recognitionRef.current.start();
    }
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return React.createElement('div', { className: "flex flex-col h-screen bg-gray-950" },
    // Header
    React.createElement('div', { className: "sticky top-0 bg-gray-950 border-b border-gray-800 p-6 z-10" },
      React.createElement('div', { className: "flex items-center justify-between" },
        React.createElement('div', { className: "flex items-center gap-3" },
          React.createElement('div', { className: "w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center" },
            React.createElement(Sparkles, { size: 24, className: "text-white" })
          ),
          React.createElement('div', null,
            React.createElement('h1', { className: "text-xl font-bold text-white" }, "Security AI Assistant"),
            React.createElement('p', { className: "text-xs text-gray-500" }, "Powered by Gemini API")
          )
        ),
        React.createElement('button', { className: "p-2 hover:bg-gray-900 rounded-xl transition-all" },
          React.createElement(Settings, { size: 20, className: "text-gray-400" })
        )
      )
    ),

    // Messages Area
    React.createElement('div', { className: "flex-1 overflow-y-auto p-6 space-y-4" },
      messages.map((msg, idx) =>
        React.createElement('div', { key: idx, className: `flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}` },
          React.createElement('div', {
            className: `max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${msg.type === 'user'
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-900 text-gray-200 border border-gray-800'
            }`
          },
            React.createElement('p', { className: "text-sm leading-relaxed" }, msg.text),
            msg.type === 'bot' && React.createElement('div', { className: "flex gap-2 mt-2" },
              React.createElement('button', {
                onClick: () => copyToClipboard(msg.text, idx),
                className: "p-1 hover:bg-gray-800 rounded transition-all"
              },
                copiedIndex === idx ? React.createElement(Check, { size: 16, className: "text-green-500" }) : React.createElement(Copy, { size: 16, className: "text-gray-500" })
              ),
              React.createElement('button', {
                onClick: () => speak(msg.text),
                disabled: isSpeaking,
                className: "p-1 hover:bg-gray-800 rounded transition-all disabled:opacity-50"
              },
                React.createElement(Volume2, { size: 16, className: "text-gray-500" })
              )
            )
          )
        )
      ),
      isLoading && React.createElement('div', { className: "flex justify-start" },
        React.createElement('div', { className: "bg-gray-900 border border-gray-800 px-4 py-3 rounded-2xl" },
          React.createElement('div', { className: "flex items-center gap-2" },
            React.createElement(Loader2, { size: 16, className: "animate-spin text-indigo-400" }),
            React.createElement('span', { className: "text-sm text-gray-400" }, "Analyzing...")
          )
        )
      ),
      React.createElement('div', { ref: messagesEndRef })
    ),

    // Input Area
    React.createElement('div', { className: "sticky bottom-0 bg-gray-950 border-t border-gray-800 p-6" },
      React.createElement('div', { className: "space-y-4" },
        React.createElement('div', { className: "flex gap-2 bg-gray-900 border border-gray-800 rounded-2xl p-2" },
          React.createElement('input', {
            type: "text",
            value: input,
            onChange: (e) => setInput(e.target.value),
            onKeyPress: (e) => e.key === 'Enter' && handleSend(),
            placeholder: "Ask about security threats, passwords, or best practices...",
            className: "flex-1 bg-transparent text-white placeholder-gray-600 px-4 py-2 focus:outline-none"
          }),
          React.createElement('button', {
            onClick: toggleVoiceInput,
            className: `p-2 rounded-xl transition-all ${isListening ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`
          },
            isListening ? React.createElement(MicOff, { size: 20 }) : React.createElement(Mic, { size: 20 })
          ),
          React.createElement('button', {
            onClick: handleSend,
            disabled: isLoading || !input.trim(),
            className: "p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all disabled:bg-gray-700"
          },
            React.createElement(Send, { size: 20 })
          )
        ),
        React.createElement('div', { className: "flex items-center gap-4 text-sm" },
          React.createElement('label', { className: "flex items-center gap-2 cursor-pointer" },
            React.createElement('input', {
              type: "checkbox",
              checked: voiceEnabled,
              onChange: (e) => setVoiceEnabled(e.target.checked),
              className: "rounded"
            }),
            React.createElement('span', { className: "text-gray-400" }, "Voice Response")
          ),
          React.createElement('select', {
            value: voiceRate,
            onChange: (e) => setVoiceRate(parseFloat(e.target.value)),
            className: "bg-gray-900 text-gray-300 px-3 py-1 rounded border border-gray-800 text-xs"
          },
            React.createElement('option', { value: 0.8 }, "Slow"),
            React.createElement('option', { value: 1 }, "Normal"),
            React.createElement('option', { value: 1.2 }, "Fast")
          )
        )
      )
    )
  );
};

export default AIAssistant;
