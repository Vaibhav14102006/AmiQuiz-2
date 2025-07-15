import React from 'react';
// import { Badge } from "./ui/badge"; // Uncomment if you have a badge UI component

interface Badge {
  badge_id: number;
  name: string;
  description: string;
  icon_url?: string;
  earned?: boolean;
}

interface BadgesGalleryProps {
  badges: Badge[]; // All badges, with earned status
}

const BadgesGallery: React.FC<BadgesGalleryProps> = ({ badges }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Badges & Achievements</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Map over badges and display each badge */}
        {badges.map((badge) => (
          <div key={badge.badge_id} className={`rounded-lg shadow p-4 flex flex-col items-center border ${badge.earned ? 'bg-green-100' : 'bg-gray-100'}`}> 
            {/* Badge icon */}
            {badge.icon_url ? (
              <img src={badge.icon_url} alt={badge.name} className="w-12 h-12 mb-2" />
            ) : (
              <div className="w-12 h-12 mb-2 bg-gray-300 rounded-full" />
            )}
            <span className="font-semibold">{badge.name}</span>
            <span className="text-xs text-gray-500 mb-2 text-center">{badge.description}</span>
            {badge.earned && <span className="text-green-600 font-bold">Earned</span>}
          </div>
        ))}
      </div>
      {/* TODO: Add logic to fetch badges and earned status from API */}
    </div>
  );
};

export default BadgesGallery;
export type { Badge }; 