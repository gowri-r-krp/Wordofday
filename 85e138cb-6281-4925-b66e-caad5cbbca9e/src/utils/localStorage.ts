import { WordType } from './wordData';
const HISTORY_KEY = 'word_history';
export function getWordHistory(): WordType[] {
  const historyString = localStorage.getItem(HISTORY_KEY);
  if (!historyString) return [];
  try {
    return JSON.parse(historyString);
  } catch (error) {
    console.error('Failed to parse word history:', error);
    return [];
  }
}
export function saveWordHistory(history: WordType[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Failed to save word history:', error);
  }
}