import React from 'react';

interface SpeechFeedbackProps {
  feedback: {
    type: 'correct' | 'incorrect';
    message: string;
  } | null;
}

const SpeechFeedback: React.FC<SpeechFeedbackProps> = ({ feedback }) => {
  if (!feedback) return null;

  const baseClasses = "absolute top-20 left-1/2 -translate-x-1/2 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 z-20";
  const colorClasses = feedback.type === 'correct' ? 'bg-green-500' : 'bg-red-500';

  return (
    <div className={`${baseClasses} ${colorClasses}`} dir="rtl">
      <p>{feedback.message}</p>
    </div>
  );
};

export default SpeechFeedback;
