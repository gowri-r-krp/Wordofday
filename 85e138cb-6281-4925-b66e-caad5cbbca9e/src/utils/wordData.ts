export type WordType = {
  id: string;
  word: string;
  definition: string;
  example: string;
  pronunciation: string;
  dateViewed?: string;
};
export const sampleWords: WordType[] = [{
  id: '1',
  word: 'Ephemeral',
  definition: 'Lasting for a very short time.',
  example: 'The ephemeral beauty of cherry blossoms makes them all the more special.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/ephemeral__us_1.mp3'
}, {
  id: '2',
  word: 'Serendipity',
  definition: 'The occurrence of events by chance in a happy or beneficial way.',
  example: 'The discovery of penicillin was a serendipity that changed medicine forever.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/serendipity__us_1.mp3'
}, {
  id: '3',
  word: 'Eloquent',
  definition: 'Fluent or persuasive in speaking or writing.',
  example: 'Her eloquent speech moved the entire audience to tears.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/eloquent__us_1.mp3'
}, {
  id: '4',
  word: 'Perseverance',
  definition: 'Persistence in doing something despite difficulty or delay in achieving success.',
  example: 'Through perseverance, she finally mastered the difficult technique.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/perseverance__us_1.mp3'
}, {
  id: '5',
  word: 'Mellifluous',
  definition: 'Sweet or musical; pleasant to hear.',
  example: 'The mellifluous tones of the cello filled the concert hall.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/mellifluous__us_1.mp3'
}, {
  id: '6',
  word: 'Quintessential',
  definition: 'Representing the most perfect or typical example of a quality or class.',
  example: "The quintessential British gentleman drinks tea at four o'clock.",
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/quintessential__us_1.mp3'
}, {
  id: '7',
  word: 'Ubiquitous',
  definition: 'Present, appearing, or found everywhere.',
  example: 'Smartphones have become ubiquitous in modern society.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/ubiquitous__us_1.mp3'
}, {
  id: '8',
  word: 'Sycophant',
  definition: 'A person who acts obsequiously toward someone important in order to gain advantage.',
  example: 'The CEO was surrounded by sycophants afraid to give honest feedback.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/sycophant__us_1.mp3'
}, {
  id: '9',
  word: 'Resilience',
  definition: 'The capacity to recover quickly from difficulties; toughness.',
  example: 'The resilience of the human spirit is remarkable in times of crisis.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/resilience__us_1.mp3'
}, {
  id: '10',
  word: 'Ineffable',
  definition: 'Too great or extreme to be expressed or described in words.',
  example: 'The beauty of the aurora borealis was almost ineffable.',
  pronunciation: 'https://audio.oxforddictionaries.com/en/mp3/ineffable__us_1.mp3'
}];