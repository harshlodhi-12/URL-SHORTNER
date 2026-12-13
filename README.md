# URL Shortener

A full-stack URL shortener built with React (Vite), Tailwind CSS and axios on the frontend, and a REST API on the backend.

Enter a long URL and get a short code back. Opening the short link redirects to the original page and counts the click.

## Features
- Shorten any valid `http`/`https` URL
- Short links redirect to the original page
- Click tracking for every short link
- Manage all your links in one list: copy or delete them
- Input validation with error messages for invalid URLs
- Frontend and backend connected through API calls (create, fetch, delete)

## API Endpoints
- `POST /api/urls` – create a short URL
- `GET /api/urls` – get all URLs
- `DELETE /api/urls/:id` – delete a URL
- `GET /:shortCode` – redirect to the original URL and increase the click count
