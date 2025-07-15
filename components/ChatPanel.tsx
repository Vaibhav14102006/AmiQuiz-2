import React from 'react';

const ChatPanel: React.FC = () => {
  return (
    <div className="p-4 h-80 flex flex-col">
      <h2 className="text-xl font-bold mb-4">Discussion</h2>
      {/* Message List */}
      <div className="flex-1 overflow-y-auto bg-gray-50 rounded p-2 mb-2">[Messages go here]</div>
      {/* Message Input */}
      <div className="flex gap-2">
        <input className="border rounded px-2 py-1 flex-1" placeholder="Type a message..." />
        <button className="bg-blue-600 text-white px-3 py-1 rounded">Send</button>
      </div>
      {/* TODO: Add logic for sending/receiving messages, real-time updates */}
    </div>
  );
};

export default ChatPanel; 