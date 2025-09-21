import { useState, useEffect } from 'react';
import { RecentEmoticon } from '../types';

const MAX_RECENT_ITEMS = 20;
const STORAGE_KEY = 'animalkey_recent_emoticons';

export const useRecentEmoticons = () => {
  const [recentEmoticons, setRecentEmoticons] = useState<RecentEmoticon[]>([]);

  useEffect(() => {
    loadRecentEmoticons();
  }, []);

  const loadRecentEmoticons = async () => {
    try {
      const result = await chrome.storage.local.get(STORAGE_KEY);
      if (result[STORAGE_KEY]) {
        setRecentEmoticons(result[STORAGE_KEY]);
      }
    } catch (error) {
      console.error('Failed to load recent emoticons:', error);
    }
  };

  const addRecentEmoticon = async (emoticon: string, category?: string) => {
    const newItem: RecentEmoticon = {
      emoticon,
      timestamp: Date.now(),
      category: category as any
    };

    const updated = [
      newItem,
      ...recentEmoticons.filter(item => item.emoticon !== emoticon)
    ].slice(0, MAX_RECENT_ITEMS);

    setRecentEmoticons(updated);
    
    try {
      await chrome.storage.local.set({ [STORAGE_KEY]: updated });
    } catch (error) {
      console.error('Failed to save recent emoticon:', error);
    }
  };

  return {
    recentEmoticons: recentEmoticons.map(item => item.emoticon),
    addRecentEmoticon
  };
};