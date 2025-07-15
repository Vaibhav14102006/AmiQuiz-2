import React from 'react';
import { useRouter as useAppRouter } from 'next/navigation';

interface TopBarProps {
  onLogout?: () => void;
  showThemeToggle?: boolean;
  theme?: string;
  setTheme?: (theme: string) => void;
  router?: any; // Accept router as a prop for compatibility
}

const TopBar: React.FC<TopBarProps> = ({ onLogout, showThemeToggle, theme, setTheme, router }) => {
  // Use provided router (from next/router) if available, else fallback to next/navigation
  const fallbackRouter = useAppRouter();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      alert('Logged out! (Implement real logout logic)');
    }
  };

  const handleBack = () => {
    if (router && typeof router.back === 'function') {
      router.back();
    } else {
      fallbackRouter.back();
    }
  };

  return (
    <div className="flex justify-between items-center p-4 border-b border-gray-200 mb-2">
      <button
        onClick={handleBack}
        className="bg-[var(--accent)] text-white px-4 py-2 rounded shadow hover:opacity-90 transition"
      >
        ← Back
      </button>
      <div className="flex items-center gap-4">
        {showThemeToggle && theme && setTheme && (
          <div className="flex items-center gap-2">
            <span className="font-semibold">Theme:</span>
            <select
              value={theme}
              onChange={e => setTheme(e.target.value)}
              className="rounded px-2 py-1 border"
            >
              <option value="wr">WR Theme</option>
              <option value="eye">Eye-Friendly</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded shadow hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default TopBar; 