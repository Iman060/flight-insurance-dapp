// Theme management utilities

export const getTheme = () => {
  if (typeof window === 'undefined') return 'light';
  return localStorage.getItem('theme') || 'light';
};

export const setTheme = (theme) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
};

export const initTheme = () => {
  if (typeof window === 'undefined') return;
  const theme = getTheme();
  setTheme(theme);
};

