import React from 'react';

const AchievementsBadges: React.FC = () => {
  return (
    <div className="wr-card mb-6">
      <h2 className="text-xl font-bold mb-2">Achievements & Badges</h2>
      <div className="flex gap-4 flex-wrap">
        {/* Example unlocked badge */}
        <div className="wr-badge-unlocked flex flex-col items-center">
          <div className="w-12 h-12 bg-[#00E0FF] rounded-full mb-1" />
          <span className="text-xs font-semibold">First Quiz</span>
        </div>
        {/* Example locked badge */}
        <div className="wr-badge-locked flex flex-col items-center">
          <div className="w-12 h-12 bg-gray-300 rounded-full mb-1" />
          <span className="text-xs font-semibold">Top Scorer</span>
        </div>
        {/* TODO: Map over real badges */}
      </div>
    </div>
  );
};

export default AchievementsBadges; 