import React, { useState } from 'react';
import { VolumeIcon } from 'lucide-react';
import { WordType } from '../utils/wordData';
type WordCardProps = {
  word: WordType;
};
export function WordCard({
  word
}: WordCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const playPronunciation = () => {
    setIsPlaying(true);
    const audio = new Audio(word.pronunciation);
    audio.onended = () => setIsPlaying(false);
    audio.play().catch(error => {
      console.error('Failed to play audio:', error);
      setIsPlaying(false);
    });
  };
  return <div className="w-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 shadow-lg text-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold">{word.word}</h2>
        <button onClick={playPronunciation} disabled={isPlaying} className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all" aria-label="Play pronunciation">
          <VolumeIcon size={24} className={isPlaying ? 'animate-pulse' : ''} />
        </button>
      </div>
      <div className="bg-white bg-opacity-10 p-4 rounded-lg">
        <p className="font-medium mb-4">{word.definition}</p>
        {word.example && <p className="text-white text-opacity-90 italic">"{word.example}"</p>}
      </div>
    </div>;
}