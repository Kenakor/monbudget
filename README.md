# Bedou Magique

Application de suivi des dépenses, 100 % hors ligne (PWA). Les données restent dans le téléphone (IndexedDB).

- Mise à jour : modifier les fichiers puis augmenter `CACHE_VERSION` dans `sw.js`.
- Recompiler le CSS : `cd outils && npx tailwindcss@3 -c tailwind.config.js -i input.css -o ../app.css --minify`
