/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Warm organic neutral scale
        sand: {
          50: '#FAF8F5',
          100: '#F4EFEA',
          200: '#E8E1D7',
          300: '#D8CDC0',
          400: '#BAA795',
          500: '#8E7965',
          600: '#6B5A4B',
          700: '#4A3D32',
          800: '#2E251E',
          900: '#191410',
        },
        // Deep forest & eucalyptus green palette (refined, non-AI)
        forest: {
          50: '#F2F7F4',
          100: '#E1EFE7',
          200: '#C2DFCF',
          300: '#94C5AA',
          400: '#5FA47E',
          500: '#348259',
          600: '#1E5E3E',
          700: '#17472F',
          800: '#103221',
          900: '#0B2217',
          950: '#05130C',
        },
        // Warm Terracotta / Clay
        terracotta: {
          50: '#FDF6F3',
          100: '#FBEDE7',
          200: '#F7D7CB',
          300: '#EFB6A3',
          400: '#E1886C',
          500: '#C75D3B',
          600: '#A74626',
          700: '#85351D',
          800: '#672A18',
          900: '#491F13',
        },
        // Warm Honey & Caramel
        honey: {
          50: '#FDFBF4',
          100: '#FBF5E4',
          200: '#F7E7BD',
          300: '#F0D48D',
          400: '#E4BC57',
          500: '#C8992A',
          600: '#A4791E',
          700: '#7E5B18',
          800: '#5C4113',
          900: '#3D2A0E',
        },
        // Sage / Celadon subtle tint
        sage: {
          50: '#F5F7F5',
          100: '#E8EBE8',
          200: '#D2DAD2',
          300: '#B4C2B4',
          400: '#8FA38F',
          500: '#6D846D',
          600: '#546854',
          700: '#404F40',
          800: '#2E382E',
          900: '#1D241D',
        },
        // Keep brand aliases pointing to forest for backward compatibility
        brand: {
          50: '#F2F7F4',
          100: '#E1EFE7',
          200: '#C2DFCF',
          300: '#94C5AA',
          400: '#5FA47E',
          500: '#348259',
          600: '#1E5E3E',
          700: '#17472F',
          800: '#103221',
          900: '#0B2217',
          950: '#05130C',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'warm-xs': '0 1px 2px rgba(34, 28, 22, 0.04)',
        'warm-sm': '0 2px 4px rgba(34, 28, 22, 0.05), 0 1px 2px rgba(34, 28, 22, 0.03)',
        'warm-md': '0 4px 12px rgba(34, 28, 22, 0.06), 0 1px 3px rgba(34, 28, 22, 0.04)',
        'warm-lg': '0 10px 25px -3px rgba(34, 28, 22, 0.08), 0 4px 6px -2px rgba(34, 28, 22, 0.04)',
        'warm-xl': '0 20px 35px -5px rgba(34, 28, 22, 0.1), 0 8px 10px -6px rgba(34, 28, 22, 0.05)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
