import React from 'react';

const LiveQuizBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-lg p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold mb-2">Live Quiz Now!</h3>
          <p className="text-red-100">Advanced Mathematics • 15 questions • 30 min</p>
        </div>
        <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded font-bold transition-colors backdrop-blur-sm">
          Join Now
        </button>
      </div>
    </div>
  );
};

export default LiveQuizBanner; 