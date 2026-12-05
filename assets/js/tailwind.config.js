// Tailwind Play CDN config — shared by index.html and app.html.
// For production, move this into tailwind.config.js and build with the Tailwind CLI.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { 950: '#000c1c', 900: '#001024' },
        gold: { 50: '#fdf8ec', 100: '#f9eed3', 300: '#f3da95', 400: '#dcbc7a', 500: '#c9a257', 600: '#b8862f', 700: '#8a692c' },
        ink: '#1d1d1f',
        muted: '#6e6e73',
        line: '#e8e8ed',
        surface: '#f5f5f7',
      },
      screens: { xs: '420px' },
      boxShadow: { gold: '0 10px 30px -12px rgba(184,134,47,.55)' },
    },
  },
};
