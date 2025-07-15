import React from 'react';

const StreaksWidget: React.FC = () => {
  return (
    <div className="wr-card mb-6 flex items-center gap-3">
      <div className="w-10 h-10 bg-[#00FFB2] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow">🔥</div>
      <div>
        <div className="text-lg font-bold">5-day streak!</div>
        <div className="text-xs text-gray-500">Keep it up!</div>
      </div>
      {/* TODO: Use real streak data */}
    </div>
  );
};

export default StreaksWidget; 