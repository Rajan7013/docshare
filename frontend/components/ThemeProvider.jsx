'use client';
import { useEffect, useState } from 'react';

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const t = localStorage.getItem('theme') || 'light';
    setTheme(t);
    document.documentElement.classList.toggle('dark', t === 'dark');
  }, []);
  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  }
  return (
    <div className={`min-h-screen ${theme==='dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <header className="p-4 flex justify-between items-center border-b">
        <h1 className="text-xl font-semibold">DocShare</h1>
        <div>
          <button onClick={toggle} className="px-3 py-1 rounded border">
            {theme === 'light' ? 'Dark' : 'Light'} mode
          </button>
        </div>
      </header>
      <main className="p-6">{children}</main>
    </div>
  )
}