export interface AnimalEmoticon {
  icon: string;
  name: string;
  emoticons: string[];
}

export type AnimalCategory = 'bear' | 'cat' | 'dog' | 'rabbit' | 'chick' | 'baby' | 'wings';

export interface RecentEmoticon {
  emoticon: string;
  timestamp: number;
  category?: AnimalCategory;
}