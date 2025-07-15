import React from 'react';

const QuickNavigationPanel: React.FC = () => {
  return (
    <div className="wr-card mb-4">
      <h3 className="text-lg font-bold mb-2">Quick Navigation</h3>
      <input className="border rounded p-2 w-full" placeholder="Search..." />
      {/* TODO: Add real search logic */}
    </div>
  );
};

export default QuickNavigationPanel; 