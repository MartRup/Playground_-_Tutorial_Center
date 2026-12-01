tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', '"Noto Sans TC"', 'sans-serif'],
        sans: ['"Nunito"', '"Noto Sans TC"', 'sans-serif'],
        tc: ['"Noto Sans TC"', 'sans-serif'],
      },
      colors: {
        brand: {
          crimson: '#C62828',
          crimsonDark: '#9E1B1B',
          olive: '#689F38',
          oliveLight: '#8BC34A',
          yellow: '#FFD600',
          yellowSoft: '#FFF59D',
          blue: '#1565C0',
          blueLight: '#1E88E5',
          cream: '#FFFDF7',
          warm: '#FEF9E7',
        },
      },
      boxShadow: {
        playful:
          '0 12px 28px -6px rgba(198, 40, 40, 0.12), 0 8px 14px -6px rgba(21, 101, 192, 0.08)',
        card: '0 4px 20px rgba(0, 0, 0, 0.05)',
      },
    },
  },
};
