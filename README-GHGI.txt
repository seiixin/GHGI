GHGI Laguna – Laravel + React Breeze Code Pack
==============================================

This zip contains ONLY the custom code for the GHGI Laguna system
(controllers, models, migrations, seeders, React pages, Tailwind config)
to be applied on top of a fresh Laravel + Breeze (React) project.

1. Create a new Laravel project and install Breeze (React):

   composer create-project laravel/laravel ghgi-laguna
   cd ghgi-laguna
   composer require laravel/breeze --dev
   php artisan breeze:install react
   npm install

2. Copy the contents of this zip INTO your Laravel project folder,
   preserving the directory structure. Overwrite existing files when prompted:

   - routes/web.php
   - app/Http/Controllers/*.php
   - app/Models/*.php
   - database/migrations/2025_01_01_00000*_*.php
   - database/seeders/DatabaseSeeder.php
   - database/seeders/GhgiSeed.php
   - resources/js/app.jsx
   - resources/js/Layouts/AuthenticatedLayout.jsx
   - resources/js/Pages/Dashboard.jsx
   - resources/js/Pages/Quantification.jsx
   - resources/js/Pages/Summary.jsx
   - resources/js/Pages/Map.jsx
   - tailwind.config.js
   - public/geo/laguna.geojson (you must copy from your original GHGI assets/geo/laguna.geojson)

3. Set up .env DB config then run:

   php artisan migrate
   php artisan db:seed

4. Build frontend & run dev server:

   npm run dev
   php artisan serve

5. Open http://127.0.0.1:8000

   Use Breeze auth (register / login) then access:

   /dashboard
   /quantification
   /summary
   /map
