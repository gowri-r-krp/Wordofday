import React, { useEffect, useState } from 'react';
import { WordType, sampleWords } from '../utils/wordData';
import { getWordHistory, saveWordHistory } from '../utils/localStorage';
export function useWordOfTheDay() {
  const [todayWord, setTodayWord] = useState<WordType | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const selectWordOfTheDay = () => {
      setLoading(true);
      // Get history from local storage
      const history = getWordHistory();
      // Check if we already selected a word today
      const today = new Date().toDateString();
      const lastWordDate = localStorage.getItem('lastWordDate');
      const lastWord = localStorage.getItem('lastWord');
      if (lastWordDate === today && lastWord) {
        setTodayWord(JSON.parse(lastWord));
        setLoading(false);
        return;
      }
      // Get IDs of words already seen
      const seenWordIds = new Set(history.map(item => item.id));
      // Filter out words already seen
      const availableWords = sampleWords.filter(word => !seenWordIds.has(word.id));
      // If all words have been seen, use the full list
      const wordPool = availableWords.length > 0 ? availableWords : sampleWords;
      // Select a random word
      const randomIndex = Math.floor(Math.random() * wordPool.length);
      const selectedWord = wordPool[randomIndex];
      // Add date viewed to the word
      const wordWithDate = {
        ...selectedWord,
        dateViewed: new Date().toISOString()
      };
      // Save to localStorage
      localStorage.setItem('lastWordDate', today);
      localStorage.setItem('lastWord', JSON.stringify(wordWithDate));
      // Add to history
      const updatedHistory = [wordWithDate, ...history];
      saveWordHistory(updatedHistory);
      setTodayWord(wordWithDate);
      setLoading(false);
    };
    selectWordOfTheDay();
  }, []);
  return {
    todayWord,
    loading
  };
}
export function useWordHistory() {
  const [wordHistory, setWordHistory] = useState<WordType[]>([]);
  useEffect(() => {
    const history = getWordHistory();
    setWordHistory(history);
  }, []);
  return {
    wordHistory
  };
}