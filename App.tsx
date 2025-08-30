
import React, { useState, useEffect } from 'react';
import { getAlphabetData } from './services/geminiService';
import { AlphabetCard, AppView } from './types';
import LoadingSpinner from './components/LoadingSpinner';
import ARView from './components/ARView';
import PrintMarkers from './components/PrintMarkers';

const MainMenu: React.FC<{ onStart: () => void; onPrint: () => void; }> = ({ onStart, onPrint }) => {
    return (
        <div 
            dir="rtl" 
            className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 flex flex-col justify-center items-center p-4 text-white text-center"
        >
            <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl max-w-lg">
                <h1 className="text-6xl font-extrabold mb-2" style={{ fontFamily: 'Tahoma, sans-serif' }}>حروفي السحرية</h1>
                <p className="text-xl mb-8 opacity-90">لعبة تعليمية بالواقع المعزز لتعلم الحروف العربية</p>

                <div className="space-y-4">
                    <button 
                        onClick={onStart} 
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-2xl py-4 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out"
                    >
                        🚀 ابدأ اللعب
                    </button>
                    <button 
                        onClick={onPrint}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold text-2xl py-4 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out"
                    >
                        🖨️ اطبع الكروت
                    </button>
                </div>
                 <p className="mt-8 text-sm opacity-80">
                    طوّر باستخدام Gemini API و React
                </p>
            </div>
        </div>
    );
};


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.MainMenu);
  const [cardsData, setCardsData] = useState<AlphabetCard[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setIsLoading(true);
        const data = await getAlphabetData();
        setCardsData(data);
        setError(null);
      } catch (err) {
        setError("Failed to load alphabet data. Please check your connection or API key.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  if (isLoading) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex flex-col justify-center items-center text-white">
            <LoadingSpinner />
            <p className="mt-4 text-lg">...جاري تحميل عالم الحروف</p>
        </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-screen bg-red-800 flex justify-center items-center text-white p-4 text-center">
            <p className="text-xl">{error}</p>
        </div>
    );
  }

  switch (currentView) {
    case AppView.ARView:
      return <ARView cardsData={cardsData} onExit={() => setCurrentView(AppView.MainMenu)} />;
    case AppView.Printables:
      return <PrintMarkers cardsData={cardsData} onBack={() => setCurrentView(AppView.MainMenu)} />;
    case AppView.MainMenu:
    default:
      return <MainMenu onStart={() => setCurrentView(AppView.ARView)} onPrint={() => setCurrentView(AppView.Printables)} />;
  }
};

export default App;
