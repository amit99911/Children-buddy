
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { ChatBubble } from './components/ChatBubble';
import { MessageInput } from './components/MessageInput';
import { LoadingIndicator } from './components/LoadingIndicator';
import { Message } from './types';
import { startChatSession, sendMessage } from './services/geminiService';
import type { Chat } from '@google/genai';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const initializeChat = useCallback(async () => {
    try {
      const chat = startChatSession();
      chatRef.current = chat;
      setMessages([
        {
          id: 'init-1',
          text: "Hi there! I'm Sparky, your friendly helper. What's on your mind today? You can ask me about your homework or anything you're curious about! ✨",
          sender: 'model',
        },
      ]);
      setError(null);
    } catch (err) {
      console.error('Initialization error:', err);
      setError('Could not start a session with Sparky. Please check your connection or API key and refresh the page.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    initializeChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (userInput: string) => {
    if (!chatRef.current || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: userInput,
      sender: 'user',
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const modelResponse = await sendMessage(chatRef.current, userInput);
      const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: modelResponse,
        sender: 'model',
      };
      setMessages((prevMessages) => [...prevMessages, modelMessage]);
    } catch (err) {
      console.error('API Error:', err);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Oops! Sparky had a little glitch. Please try asking again in a moment.",
        sender: 'model',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
      setError('Failed to get a response from Sparky.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-cyan-50 font-sans">
      <Header />
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isLoading && messages.length > 1 && <LoadingIndicator />}
        {error && <div className="text-center text-red-500 font-semibold p-4">{error}</div>}
      </main>
      <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
