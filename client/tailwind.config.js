/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', '[class~="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--background)',
        card: 'var(--surface)',
        dark1: 'var(--surface)',
        dark2: 'var(--surface-secondary)',
        border: 'var(--border)',
        muted: 'var(--text-muted)',
        peach: 'var(--brand-primary)',
        lavender: 'var(--brand-purple)',
        'peach-bg': 'var(--brand-peach-bg)',
        'lavender-bg': 'var(--brand-lavender-bg)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        danger: 'var(--danger)',
        info: 'var(--info)',
      },
    },
  },
  plugins: [],
}
