import React from 'react';

const ProgressTracker: React.FC = () => {
  return (
    <div className="wr-card mb-6">
      <h2 className="text-xl font-bold mb-2">Progress Tracker</h2>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div className="bg-[#3B7A57] h-4 rounded-full" style={{ width: '60%' }} />
      </div>
      <div className="text-right text-xs mt-1">60% complete</div>
      {/* TODO: Use real progress data */}
    </div>
  );
};

export default ProgressTracker; 