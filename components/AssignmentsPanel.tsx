import React from 'react';

const AssignmentsPanel: React.FC = () => {
  return (
    <div className="wr-card mb-4">
      <h3 className="text-lg font-bold mb-2">Assignments</h3>
      <ul className="text-sm space-y-1">
        <li>Pending: 1</li>
        <li>Completed: 4</li>
        <li>Overdue: 0</li>
      </ul>
      {/* TODO: Use real assignments data */}
    </div>
  );
};

export default AssignmentsPanel; 