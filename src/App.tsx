import { useState } from 'react';
import { TabButton } from './components/TabButton';
import { EmoticonGrid } from './components/EmoticonGrid';
import { animalEmoticons } from './data/emoticons';
import { useRecentEmoticons } from './hooks/useRecentEmoticons';
import { copyToClipboard } from './utils/clipboard';
import { AnimalCategory } from './types';

type TabType = 'recent' | AnimalCategory;

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('recent');
  const [showToast, setShowToast] = useState(false);
  const { recentEmoticons, addRecentEmoticon } = useRecentEmoticons();

  const handleEmoticonClick = async (emoticon: string) => {
    const success = await copyToClipboard(emoticon);
    if (success) {
      await addRecentEmoticon(emoticon, activeTab !== 'recent' ? activeTab : undefined);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  const getCurrentEmoticons = () => {
    if (activeTab === 'recent') {
      return recentEmoticons;
    }
    return animalEmoticons[activeTab].emoticons;
  };

  return (
    <div className="h-full flex flex-col bg-sky-lighter">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="flex gap-1 p-2 overflow-x-auto">
          <TabButton
            icon="⏰"
            isActive={activeTab === 'recent'}
            onClick={() => setActiveTab('recent')}
          />
          {Object.entries(animalEmoticons).map(([key, data]) => (
            <TabButton
              key={key}
              icon={data.icon}
              isActive={activeTab === key}
              onClick={() => setActiveTab(key as AnimalCategory)}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'recent' && recentEmoticons.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 p-8">
            <div className="text-center">
              <div className="text-4xl mb-2">📝</div>
              <p className="text-sm">아직 사용한 이모티콘이 없어요</p>
              <p className="text-xs mt-1">탭에서 이모티콘을 선택해보세요!</p>
            </div>
          </div>
        ) : (
          <EmoticonGrid
            emoticons={getCurrentEmoticons()}
            onEmoticonClick={handleEmoticonClick}
          />
        )}
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-sky-dark text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
          복사되었습니다! 📋
        </div>
      )}
    </div>
  );
}

export default App;