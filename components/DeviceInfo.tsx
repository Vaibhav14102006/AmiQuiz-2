import React from 'react';

const DeviceInfo: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">User Device Info</h2>
      <div className="bg-gray-100 rounded p-2">[Device info list goes here]</div>
      {/* TODO: Fetch and display device info from API */}
    </div>
  );
};

export default DeviceInfo; 