import React, { useEffect } from 'react';
import { WordCard } from '../components/WordCard';
import { useWordOfTheDay } from '../hooks/useWordOfTheDay';
export function Home() {
  const {
    todayWord,
    loading
  } = useWordOfTheDay();
  if (loading) {
    return <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-pulse text-gray-500">
          Loading today's word...
        </div>
      </div>;
  }
  return <div className="flex flex-col items-center py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Word of the Day</h1>
      {todayWord && <WordCard word={todayWord} />}
    </div>;
}