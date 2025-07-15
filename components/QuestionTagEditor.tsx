import React from 'react';

const QuestionTagEditor: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Question Tag Editor</h2>
      {/* Tag Input */}
      <div className="mb-4">
        <input className="border rounded px-2 py-1 w-full" placeholder="Add a tag..." />
        <button className="ml-2 bg-green-600 text-white px-3 py-1 rounded">Add</button>
      </div>
      {/* Tag List */}
      <div>
        <span className="font-semibold">Tags:</span>
        <div className="flex flex-wrap gap-2 mt-2">[Tag list goes here]</div>
      </div>
      {/* TODO: Add logic for adding/removing tags, fetching tags from API */}
    </div>
  );
};

export default QuestionTagEditor; 