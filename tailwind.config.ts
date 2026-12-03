import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Palet resmi SMP PGRI AS SARQOWI (sama dengan situs Apps Script v8)
        brand: '#991B1B', // marun — warna utama
        brandDark: '#7F1D1D',
        navy: '#0F172A', // header, top bar, footer, teks utama
        gold: '#D97706', // aksen / CTA utama
        goldLight: '#F59E0B',
        canvas: '#F8FAFC', // latar bagian berselang
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
