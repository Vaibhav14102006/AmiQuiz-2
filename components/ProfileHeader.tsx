import React from 'react';

const ProfileHeader: React.FC = () => {
  return (
    <div className="flex items-center justify-between wr-card mb-6">
      <div className="flex items-center gap-4">
        <img src="/public/placeholder-user.jpg" alt="Profile" className="w-16 h-16 rounded-full border-4 border-[#6CA0DC] shadow" />
        <div>
          <h1 className="text-2xl font-bold">Welcome, [Student Name]!</h1>
          <p className="text-sm text-gray-500">Semester: [Semester]</p>
        </div>
      </div>
      <div className="text-right">
        <span className="italic text-lg text-[#8F7EE6]">"Keep pushing your limits!"</span>
      </div>
      {/* TODO: Add theme toggle, progress bar, and real data */}
    </div>
  );
};

export default ProfileHeader; 