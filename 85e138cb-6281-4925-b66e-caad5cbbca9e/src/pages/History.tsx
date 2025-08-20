import React from 'react';
import { useWordHistory } from '../hooks/useWordOfTheDay';
export function History() {
  const {
    wordHistory
  } = useWordHistory();
  if (wordHistory.length === 0) {
    return <div className="flex flex-col items-center py-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Your Word History
        </h1>
        <p className="text-gray-500">You haven't viewed any words yet.</p>
      </div>;
  }
  return <div className="flex flex-col items-center py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">
        Your Word History
      </h1>
      <div className="w-full space-y-4">
        {wordHistory.map((word, index) => <div key={word.id} className={`p-4 rounded-lg ${index % 2 === 0 ? 'bg-blue-50' : 'bg-purple-50'}`}>
            <h3 className="text-xl font-bold text-gray-800">{word.word}</h3>
            <p className="text-gray-600 mt-1">{word.definition}</p>
            {word.example && <p className="text-gray-500 italic mt-2">"{word.example}"</p>}
            <p className="text-xs text-gray-400 mt-2">
              Viewed on {new Date(word.dateViewed).toLocaleDateString()}
            </p>
          </div>)}
      </div>
    </div>;
}