import React from 'react';
import { AlphabetCard } from '../types';

interface PrintMarkersProps {
  cardsData: AlphabetCard[];
  onBack: () => void;
}

const Marker: React.FC<{ card: AlphabetCard }> = ({ card }) => {
    const markerUrl = `https://raw.githack.com/AR-js-org/AR.js/master/data/images/${card.marker}.png`;
    return (
        // Added `break-inside-avoid` to prevent markers from splitting across pages
        // Added a dashed border as a cutting guide for printing
        <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center text-center break-inside-avoid border-2 border-dashed border-transparent print:border-gray-400 print:shadow-none">
            <img src={markerUrl} alt={`Marker for ${card.letter}`} className="w-48 h-48 object-contain border-2 border-gray-300"/>
            <p className="mt-2 text-5xl font-bold text-blue-800 print:text-black">{card.letter}</p>
            <p className="text-2xl text-gray-600 print:text-black">{card.word}</p>
        </div>
    );
};

const PrintMarkers: React.FC<PrintMarkersProps> = ({ cardsData, onBack }) => {
  return (
    // Added print-specific background and text color
    <div className="p-8 bg-blue-50 min-h-screen text-gray-800 print:bg-white print:text-black" dir="rtl">
      {/* Container to manage print layout */}
      <div className="max-w-4xl mx-auto print:max-w-none">
        {/* This entire block is hidden during printing */}
        <div className="print:hidden">
            <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-blue-800">الكروت المطبوعة</h1>
            <button
                onClick={onBack}
                className="bg-orange-500 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-orange-600 transition duration-300 flex items-center gap-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                رجوع
            </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
                <h2 className="text-2xl font-bold mb-2">تعليمات الطباعة</h2>
                <p>١. اضغط على زر "اطبع الصفحة" لطباعة الكروت.</p>
                <p>٢. للحصول على أفضل النتائج، اطبع على ورق مقوى (كارتون).</p>
                <p>٣. قص كل كرت على حدة.</p>
                <button onClick={() => window.print()} className="mt-4 bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow hover:bg-blue-700 transition duration-300">
                    🖨️ اطبع الصفحة
                </button>
            </div>
        </div>

        {/* This is the printable area. It's visible on screen and on print. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:grid print:grid-cols-2 print:gap-4">
          {cardsData.map(card => (
            <Marker key={card.letter} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrintMarkers;