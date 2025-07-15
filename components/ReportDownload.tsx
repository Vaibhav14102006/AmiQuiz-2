import React from 'react';

const ReportDownload: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Download Reports</h2>
      {/* Export Buttons */}
      <div className="flex gap-2 mb-4">
        <button className="bg-green-600 text-white px-4 py-2 rounded">Export as PDF</button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Export as CSV</button>
      </div>
      {/* Report List */}
      <div>
        <span className="font-semibold">Available Reports</span>
        <div className="bg-gray-100 rounded p-2 mt-2">[Report list goes here]</div>
      </div>
      {/* TODO: Add logic for generating/downloading reports */}
    </div>
  );
};

export default ReportDownload; 