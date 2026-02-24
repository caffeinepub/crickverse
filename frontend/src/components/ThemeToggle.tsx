import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-muted/50 transition-colors"
      aria-label="Toggle theme"
    >
      <div className={`w-10 h-6 rounded-full transition-all duration-300 relative ${isDark ? 'bg-primary' : 'bg-muted'}`}>
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${isDark ? 'left-5' : 'left-1'}`} />
      </div>
      <div className="flex items-center gap-2">
        {isDark ? <Moon className="w-4 h-4 text-primary" /> : <Sun className="w-4 h-4 text-accent" />}
        <span className="text-sm font-medium">{isDark ? 'Dark Mode' : 'Light Mode'}</span>
      </div>
    </button>
  );
}
