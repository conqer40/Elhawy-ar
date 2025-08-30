
export interface AlphabetCard {
  letter: string;
  word: string;
  englishWord: string;
  funFact: string;
  marker: string; // e.g., 'letterA', 'letterB'
  imageUrl: string;
}

export enum AppView {
  MainMenu,
  ARView,
  Printables,
}
