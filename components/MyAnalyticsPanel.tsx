import React from 'react';

const MyAnalyticsPanel: React.FC = () => {
  return (
    <div className="wr-card mb-4">
      <h3 className="text-lg font-bold mb-2">My Analytics</h3>
      <ul className="text-sm space-y-1">
        <li>Per Quiz</li>
        <li>Per Topic</li>
        <li>Per Subject</li>
      </ul>
      {/* TODO: Link to analytics pages */}
    </div>
  );
};

export default MyAnalyticsPanel; 