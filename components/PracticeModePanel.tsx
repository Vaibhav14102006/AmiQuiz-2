import React from 'react';

const PracticeModePanel: React.FC = () => {
  return (
    <div className="wr-card mb-4">
      <h3 className="text-lg font-bold mb-2">Practice Mode</h3>
      <ul className="text-sm space-y-1">
        <li>Timed Mock Quiz</li>
        <li>Untimed Practice</li>
      </ul>
      {/* TODO: Add real practice mode logic */}
    </div>
  );
};

export default PracticeModePanel; 