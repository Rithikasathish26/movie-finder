import { useEffect } from 'react';
import Navbar from './Navbar';
import { useThemeStore } from '../store/useThemeStore';

export default function Layout({ children }) {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}