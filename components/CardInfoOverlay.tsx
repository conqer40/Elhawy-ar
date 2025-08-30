import React from 'react';
import { AlphabetCard } from '../types';

interface CardInfoOverlayProps {
  card: AlphabetCard | null;
  isListening: boolean;
  onListenClick: () => void;
  hasSpeechSupport: boolean;
}

const CardInfoOverlay: React.FC<CardInfoOverlayProps> = ({ card, isListening, onListenClick, hasSpeechSupport }) => {
  if (!card) {
    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black bg-opacity-50 text-white p-4 rounded-xl text-center shadow-lg transition-opacity duration-300 opacity-100">
            <h2 className="text-xl font-bold">وجّه الكاميرا نحو الكرت</h2>
            <p className="text-md">Point the camera at a card</p>
        </div>
    );
  }

  return (
    <div 
        dir="rtl" 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90vw] max-w-md bg-white bg-opacity-90 backdrop-blur-sm text-blue-900 p-6 rounded-2xl text-center shadow-2xl transition-all duration-500 ease-in-out transform scale-100 opacity-100"
    >
      <div className="flex items-center justify-center gap-4">
        <div className="text-7xl font-bold text-orange-500">{card.letter}</div>
        <div>
            <div className="flex items-center justify-center gap-3">
              <h2 className="text-5xl font-bold">{card.word}</h2>
              {hasSpeechSupport && (
                <button
                  onClick={onListenClick}
                  disabled={isListening}
                  className={`p-3 rounded-full transition-all duration-300 ${
                    isListening
                      ? 'bg-red-500 animate-pulse scale-110'
                      : 'bg-blue-500 hover:bg-blue-600'
                  } disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                  aria-label="انطق الكلمة"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-14 0m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </button>
              )}
            </div>
            <p className="text-2xl text-gray-600">{card.englishWord}</p>
        </div>
      </div>
      <p className="mt-4 text-lg text-gray-800">{card.funFact}</p>
    </div>
  );
};

export default CardInfoOverlay;