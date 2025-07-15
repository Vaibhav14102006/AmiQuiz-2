import React from 'react';

const NotificationsPanel: React.FC = () => {
  return (
    <div className="wr-card mb-4">
      <h3 className="text-lg font-bold mb-2">Notifications</h3>
      <ul className="text-sm space-y-1">
        <li>Quiz deadline tomorrow</li>
        <li>New assignment posted</li>
        <li>Class cancelled Friday</li>
      </ul>
      {/* TODO: Use real notifications data */}
    </div>
  );
};

export default NotificationsPanel; 