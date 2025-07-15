import React from 'react';

const QuizHistoryTable: React.FC = () => {
  return (
    <div className="wr-card mb-6">
      <h2 className="text-xl font-bold mb-2">Quiz History</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Title</th>
            <th className="text-left p-2">Score</th>
            <th className="text-left p-2">Date</th>
            <th className="text-left p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="p-2">Advanced Mathematics Quiz</td>
            <td className="p-2">18/20</td>
            <td className="p-2">2024-01-10</td>
            <td className="p-2"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Passed</span></td>
          </tr>
          <tr className="border-b">
            <td className="p-2">Physics Fundamentals</td>
            <td className="p-2">15/20</td>
            <td className="p-2">2024-01-08</td>
            <td className="p-2"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Passed</span></td>
          </tr>
          {/* TODO: Map over real quiz history */}
        </tbody>
      </table>
    </div>
  );
};

export default QuizHistoryTable; 