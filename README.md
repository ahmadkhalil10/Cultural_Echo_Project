# 🌍 Cultural Echo — Phase 2

A responsive React web application for exploring the world's cultures.

## Pages

- **Home** — Hero section, feature highlights, featured destination cards
- **Explore** — All 8 destinations with dropdown info and star-rating filter
- **Share Memory** — Form to submit travel stories, displayed live on page
- **Sustainable Tourism** — Tips + stats on responsible travel
- **Contact** — Contact info cards + working contact form

## Tech Stack

- React 18 + React Router v6
- Bootstrap 5.3
- Custom CSS (Playfair Display + Poppins fonts)

## Setup

```bash
npm install
npm start
```

## Build for production

```bash
npm run build
```

## Deploy to GitHub Pages

1. Add to `package.json`: `"homepage": "https://<username>.github.io/cultural-echo"`
2. Install: `npm install --save-dev gh-pages`
3. Add scripts:

   ```json

   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"

   ```

4. Run: `npm run deploy`

## Project Structure

```text
src/
  App.js
  index.js / index.css
  data/destinations.js
  components/
    Navbar.jsx
    Footer.jsx
    CultureCard.jsx
    DestinationModal.jsx
  pages/
    Home.jsx ![Home page](screenshots/image-4.png)
    Explore.jsx ![Explore page](screenshots/image.png)
    Memories.jsx ![Memories page](screenshots/image-1.png)
    Sustainable.jsx ![Sustainable tourism page](screenshots/image-2.png)
    Contact.jsx ![Contact page](screenshots/image-3.png)
public/
  (8 destination images)
```
