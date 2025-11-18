
import React from 'react';
import type { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
}

const SparkyAvatar: React.FC = () => (
  <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
        <path d="m13.13 12.3-1.72 2.94a.5.5 0 0 0 .8.64l2.94-1.72a.5.5 0 0 0 .13-.71l-1.25-2.15a.5.5 0 0 0-.8.64Z"/>
    </svg>
  </div>
);

const UserAvatar: React.FC = () => (
    <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
        </svg>
    </div>
);


export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isModel = message.sender === 'model';

  const bubbleClasses = isModel
    ? 'bg-white text-gray-800'
    : 'bg-cyan-600 text-white';

  const containerClasses = isModel ? 'justify-start' : 'justify-end';

  return (
    <div className={`flex items-end gap-3 ${containerClasses}`}>
      {isModel && <SparkyAvatar />}
      <div
        className={`max-w-xs md:max-w-md lg:max-w-2xl rounded-2xl p-4 shadow-md ${bubbleClasses} ${isModel ? 'rounded-bl-none' : 'rounded-br-none'}`}
      >
        <p className="text-base whitespace-pre-wrap">{message.text}</p>
      </div>
       {!isModel && <UserAvatar />}
    </div>
  );
};
