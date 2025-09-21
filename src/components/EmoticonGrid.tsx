import React from 'react';
import { EmoticonButton } from './EmoticonButton';

interface EmoticonGridProps {
  emoticons: string[];
  onEmoticonClick: (emoticon: string) => void;
}

export const EmoticonGrid: React.FC<EmoticonGridProps> = ({ emoticons, onEmoticonClick }) => {
  return (
    <div className="gap-2 p-4 overflow-y-auto flex-1">
      {emoticons.map((emoticon, index) => (
        <EmoticonButton
          key={`${emoticon}-${index}`}
          emoticon={emoticon}
          onClick={onEmoticonClick}
        />
      ))}
    </div>
  );
};