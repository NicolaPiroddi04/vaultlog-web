# VaultLog

**VaultLog** is a Progressive Web App (PWA) for tracking, organizing, and ranking video games, movies, and manga in one place across mobile and pc.

**Live Demo:** https://vaultlog-web.vercel.app

## Screenshots

| Library — Desktop (Movies) | Library — Mobile (Videogames) |
| :---: | :---: |
| <img src="screenshots/library-desktop-movies.png" alt="VaultLog desktop movies library" width="520" /> | <img src="screenshots/library-mobile-games.jpeg" alt="VaultLog mobile games library" width="220" /> |
| *Personal library grouped by status with ranked top podium.* | *Mobile-first responsive layout for browsing on the go.* |

| Discover — Desktop | Details — Desktop | Ratings — Mobile |
| :---: | :---: | :---: |
| <img src="screenshots/discover-desktop.png" alt="VaultLog desktop discover view" width="340" /> | <img src="screenshots/details-desktop.png" alt="VaultLog desktop media details" width="340" /> | <img src="screenshots/library-mobile-rated.jpeg" alt="VaultLog mobile ranked library" width="190" /> |
| *Real-time search powered by IGDB, TMDB, and Tenrai APIs.* | *Dedicated view to edit status, score, and media info.* | *Score badges and quick ranking overview on mobile.* |

## Features

- **Multi-Media Library:** Track video games, movies, and manga across statuses (`Completed`, `In Progress`, `Backlog`, `Paused`, `Dropped`).
- **Ranking & Top Podium:** Assign personal scores (0–100) and automatically highlight your top 3 titles in each category.
- **External API Search:** Real-time catalog lookup powered by **IGDB** (games), **TMDB** (movies), and **Tenrai** (manga).
- **Cloud Sync & Auth:** User authentication and persistent storage via **Supabase** with Row Level Security.
- **Local-to-Cloud Import & JSON Backup:** Migrate locally saved entries to the cloud and export a full JSON backup of your library at any time.
- **PWA & Responsive Design:** Installable on mobile and desktop with a dark, mobile-first interface.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons
- **Backend / Serverless:** Vercel Serverless Functions (proxying IGDB requests to protect API credentials and avoid CORS/405 issues)
- **Database & Auth:** Supabase (PostgreSQL, Auth, RLS)
- **APIs:** IGDB, TMDB, Tenrai

## Local Setup

1. Clone the repository:

```bash
git clone https://github.com/NicolaPiroddi04/vaultlog-web.git
cd vaultlog-web
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables (`.env.local`):

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_TMDB_API_KEY=your_tmdb_api_key
IGDB_CLIENT_ID=your_igdb_client_id
IGDB_ACCESS_TOKEN=your_igdb_access_token
```

4. Run the development server:

```bash
# Frontend only (movies & manga work; IGDB requires serverless runtime)
npm run dev

# Full stack with Vercel Serverless Functions (includes IGDB games search)
npx vercel dev
```

## Acknowledgments & Disclaimer

- This project uses the **TMDB API**, **IGDB API**, and **Tenrai API** to retrieve media metadata and cover images. VaultLog is a personal, non-commercial portfolio project and is not endorsed by or affiliated with TMDB, IGDB, Twitch, or MyAnimeList/Tenrai.
- All trademarks, titles, and cover artworks belong to their respective owners.

## License & Author

Created by **Nicola Piroddi** ([@NicolaPiroddi04](https://github.com/NicolaPiroddi04)) · ([LinkedIn](https://www.linkedin.com/in/nicola-piroddi/)).

© 2026 Nicola Piroddi. All rights reserved.  
This repository is publicly viewable for portfolio and evaluation purposes only. This software is provided "as is", without warranty of any kind.

