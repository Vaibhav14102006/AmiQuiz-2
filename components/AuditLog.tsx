import React from 'react';

const AuditLog: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Audit Log</h2>
      <div className="bg-gray-100 rounded p-2">[Audit log list goes here]</div>
      {/* TODO: Fetch and display audit logs from API */}
    </div>
  );
};

export default AuditLog; 