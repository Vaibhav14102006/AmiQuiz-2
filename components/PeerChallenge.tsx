import React from 'react';

const PeerChallenge: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Peer Challenge Mode</h2>
      {/* Challenge Button */}
      <button className="bg-blue-600 text-white px-4 py-2 rounded mb-4">Challenge a Peer</button>
      {/* Challenge History */}
      <div className="mb-4">
        <span className="font-semibold">Challenge History</span>
        <div className="bg-gray-100 rounded p-2 mt-2">[History goes here]</div>
      </div>
      {/* Rematch Option */}
      <div>
        <span className="font-semibold">Rematch</span>
        <div className="bg-gray-100 rounded p-2 mt-2">[Rematch options go here]</div>
      </div>
      {/* TODO: Add logic for sending/receiving challenges, history, rematch */}
    </div>
  );
};

export default PeerChallenge; 