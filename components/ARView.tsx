import React, { useState, useEffect } from 'react';
import { AlphabetCard } from '../types';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import CardInfoOverlay from './CardInfoOverlay';
import SpeechFeedback from './SpeechFeedback';

interface ARViewProps {
  cardsData: AlphabetCard[];
  onExit: () => void;
}

// Helper component defined outside ARView to prevent re-creation on re-renders
const MarkerEntity: React.FC<{ card: AlphabetCard }> = ({ card }) => (
  <a-marker type='pattern' url={`https://raw.githack.com/AR-js-org/AR.js/master/data/patt/${card.marker}.patt`} id={`marker-${card.marker}`}>
      <a-image
        src={card.imageUrl}
        rotation="-90 0 0"
        position="0 0 0"
        scale="1 1 1"
      ></a-image>
  </a-marker>
);

const ARView: React.FC<ARViewProps> = ({ cardsData, onExit }) => {
  const [activeCard, setActiveCard] = useState<AlphabetCard | null>(null);
  const { speak } = useSpeechSynthesis();
  
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect', message: string } | null>(null);
  const {
    transcript,
    startListening,
    isListening,
    hasRecognitionSupport,
  } = useSpeechRecognition('ar-SA');


  useEffect(() => {
    const sceneEl = document.querySelector('a-scene');

    const handleMarkerFound = (event: CustomEvent) => {
      // FIX: Cast event.target to HTMLElement to access the id property.
      const markerId = (event.target as HTMLElement).id;
      const foundCard = cardsData.find(c => `marker-${c.marker}` === markerId);
      if (foundCard) {
        setActiveCard(foundCard);
        speak(foundCard.letter, 'ar-SA');
        setTimeout(() => speak(foundCard.word, 'ar-SA'), 700);
      }
    };

    const handleMarkerLost = (event: CustomEvent) => {
        // FIX: Cast event.target to HTMLElement to access the id property.
        const markerId = (event.target as HTMLElement).id;
        const lostCard = cardsData.find(c => `marker-${c.marker}` === markerId);
        if (lostCard && activeCard?.marker === lostCard.marker) {
            setActiveCard(null);
        }
    };

    cardsData.forEach(card => {
        const markerEl = document.querySelector(`#marker-${card.marker}`);
        if(markerEl) {
            markerEl.addEventListener('markerFound', handleMarkerFound);
            markerEl.addEventListener('markerLost', handleMarkerLost);
        }
    });

    return () => {
        cardsData.forEach(card => {
            const markerEl = document.querySelector(`#marker-${card.marker}`);
            if(markerEl) {
                markerEl.removeEventListener('markerFound', handleMarkerFound);
                markerEl.removeEventListener('markerLost', handleMarkerLost);
            }
        });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardsData, speak]);

  useEffect(() => {
    if (!transcript || !activeCard) return;

    const normalizedTranscript = transcript.trim();
    const isCorrect = normalizedTranscript === activeCard.word || normalizedTranscript === activeCard.letter;

    if (isCorrect) {
      setFeedback({ type: 'correct', message: '✨ !ممتاز' });
    } else {
      setFeedback({ type: 'incorrect', message: `"${normalizedTranscript}" :حاول مرة أخرى` });
    }

    const timer = setTimeout(() => setFeedback(null), 3000);
    return () => clearTimeout(timer);
    
  }, [transcript, activeCard]);


  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <a-scene
        vr-mode-ui='enabled: false'
        renderer="logarithmicDepthBuffer: true;"
        embedded
        arjs='sourceType: webcam; debugUIEnabled: false; detectionMode: mono_and_matrix; matrixCodeType: 3x3;'>
        <a-camera gps-camera rotation-reader></a-camera>
        {cardsData.map(card => (
            <MarkerEntity key={card.marker} card={card} />
        ))}
      </a-scene>
      
      <button 
        onClick={onExit}
        className="absolute top-4 right-4 bg-orange-500 text-white font-bold py-3 px-5 rounded-full shadow-lg hover:bg-orange-600 transition duration-300 flex items-center gap-2 z-10"
        aria-label="Exit AR Mode"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        خروج
      </button>

      <SpeechFeedback feedback={feedback} />

      <CardInfoOverlay 
        card={activeCard} 
        isListening={isListening}
        onListenClick={startListening}
        hasSpeechSupport={hasRecognitionSupport}
      />
    </div>
  );
};

export default ARView;