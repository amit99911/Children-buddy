
import React from 'react';

export const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
            <path d="m13.13 12.3-1.72 2.94a.5.5 0 0 0 .8.64l2.94-1.72a.5.5 0 0 0 .13-.71l-1.25-2.15a.5.5 0 0 0-.8.64Z"/>
        </svg>
      </div>
      <div className="bg-white rounded-2xl rounded-bl-none p-4 shadow-md">
        <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
            <div className="w-2.5 h-2.5 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
            <div className="w-2.5 h-2.5 bg-gray-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};
