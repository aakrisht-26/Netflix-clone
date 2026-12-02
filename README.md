# MiniFlix

MiniFlix is a Netflix-style movie browsing site built with plain HTML, CSS and JavaScript. It was built as a project in static hosting and media storage on AWS, where it ran as an Amazon S3 static website; the live demo now runs on GitHub Pages.

> MiniFlix is a learning project. It is not affiliated with, endorsed by or connected to Netflix, Inc. Film titles, posters and clips belong to their respective owners and are used here only for a non-commercial demo.

**Live demo:** [aakrisht-26.github.io/Netflix-clone](https://aakrisht-26.github.io/Netflix-clone/) (enter any name, or continue as a guest)

## Features

- Welcome page: enter a name or continue as a guest (there are no accounts or passwords, and nothing leaves the browser)
- Home page with 10 films: hover over a card to preview its clip, and Play opens the clip in a new tab
- Genre filter and sorting by rating or year, applied together
- Watchlist and Liked pages, saved in the browser's localStorage, with a button to remove a film
- A layout that goes from three columns on a desktop to two on a tablet and one on a phone

## Tech stack

- Frontend: HTML, CSS and JavaScript (no framework, no build step)
- Hosting: Amazon S3 static website hosting (the original deployment); GitHub Pages (the current demo)
- Media: MP4 clips and JPEG posters in `assets/`

## Architecture

```
Browser --> static files: index.html (welcome), main.html, watchlist.html, liked.html, script.js, style.css
Browser --> media files: assets/videos/*.mp4 and assets/thumbnails/*.jpg
```

There is no backend. The name, the watchlist and the likes are stored in the browser, so the same files run unchanged on S3, on GitHub Pages or from a local folder.

## Run locally

```
git clone https://github.com/aakrisht-26/Netflix-clone.git
cd Netflix-clone
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Deploy to Amazon S3

1. Create a bucket and turn on static website hosting, with `index.html` as the index document.
2. Turn off "Block all public access" for the bucket and add a bucket policy that allows `s3:GetObject` on `arn:aws:s3:::<bucket>/*`.
3. Upload the HTML, CSS and JavaScript files and the `assets` folder.
4. Open the bucket's website endpoint (Properties, then Static website hosting).

An S3 website endpoint serves plain HTTP. Putting CloudFront in front of the bucket adds HTTPS and caching.

## Screenshots

<img src="https://github.com/user-attachments/assets/97a9196b-6fa7-4a96-ae0e-dc3a3c64b9e4" alt="MiniFlix login page with a guest option" width="500">

<img src="https://github.com/user-attachments/assets/ad1b8339-b792-47f5-a929-157d16c026ae" alt="MiniFlix home page with the genre filter, the sort and the film grid">

<img src="https://github.com/user-attachments/assets/5864f404-e0e1-4fd5-a15d-87251c3f9746" alt="MiniFlix watchlist page">

## Limitations

- There is no authentication: the name on the welcome page only personalizes the browser session.
- The watchlist and likes are kept per browser.
- The film list is fixed in `script.js`.

## Team

- [aakrisht-26](https://github.com/aakrisht-26)
- [17rounak](https://github.com/17rounak)
- [riddhi365](https://github.com/riddhi365)
- [Sharank874](https://github.com/Sharank874)
