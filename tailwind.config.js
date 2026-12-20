/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  safelist: [
    'border-sage/30',
    'border-vermilion/30',
    'text-sage',
    'text-vermilion',
    'bg-sageSoft',
    'bg-sageSoft/40',
    'bg-vermilionSoft',
    'bg-vermilionSoft/40',
    'border-sage',
    'border-vermilion',
    'border-gold',
    'text-gold',
    'bg-sage',
    'text-moss',
    'bg-moss',
    'text-white',
    'font-medium',
    'font-sans',
    'text-inkSoft',
    'bg-white',
    'hidden',
    'grid'
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F1E7D3',
        card: '#FFF9EC',
        borderWarm: '#D9C6A3',
        ink: '#3A2A1C',
        inkSoft: '#7A6048',
        sage: '#7A4E2B',
        sageDark: '#59371B',
        sageSoft: '#EFDFC4',
        vermilion: '#B5472E',
        vermilionSoft: '#F6E3D8',
        gold: '#B98A3E',
        moss: '#4F6B34',
        white: '#FFF9EC',
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', '"Noto Serif SC"', '"Noto Serif JP"', '"Songti TC"', '"Songti SC"', '"Hiragino Mincho ProN"', '"Yu Mincho"', '"PMingLiU"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Noto Sans TC"', '"Noto Sans SC"', '"Noto Sans JP"', '"PingFang TC"', '"PingFang SC"', '"Hiragino Sans"', '"Yu Gothic"', '"Microsoft JhengHei"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      }
    }
  },
  plugins: [],
};
