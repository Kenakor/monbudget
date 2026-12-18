// Palette Bedou Magique : "emerald" devient la couleur de marque (indigo pervenche),
// "green" reprend l'ancien vert pour l'argent qui rentre, "slate" est un gris bleuté.
module.exports = {
  content: ['../index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'] },
      colors: {
        emerald: { 50: '#EEF0FF', 100: '#E0E3FF', 200: '#C7CBFF', 300: '#A5ABFD', 400: '#8A90FB', 500: '#6366F1', 600: '#5457E6', 700: '#4245C4', 800: '#35379C', 900: '#2D2F7C', 950: '#1B1C4B' },
        green: { 50: '#ECFDF5', 100: '#D1FAE5', 200: '#A7F3D0', 300: '#6EE7B7', 400: '#34D399', 500: '#10B981', 600: '#059669', 700: '#047857', 800: '#065F46', 900: '#064E3B', 950: '#022C22' },
        slate: { 50: '#F3F5FC', 100: '#EAEDF8', 200: '#DCE0EF', 300: '#C3C8DE', 400: '#9097B5', 500: '#6B7294', 600: '#4F5677', 700: '#383E5E', 800: '#232946', 900: '#171C36', 950: '#0D1126' }
      }
    }
  }
}
