# Birthday Surprise

## Add your files
- `public/photos/` : your 60 photos (jpg, jpeg, png, webp; any names, shown in number/name order). iPhone HEIC files must be converted to JPG.
- `public/video/flower-video.mp4` : H.264 MP4 so it plays on all phones.
- `public/music/flower-music.mp3` : song for the silent flower timelapse.
- `public/music/background.mp3` : song for the letter, photos and ending.

Words and slide timing are in `lib/config.js`.

## Run
    npm install
    npm run dev        # http://localhost:3000

## Deploy to Vercel
1. Push this folder to a GitHub repository (a private one, since it holds personal photos).
2. In Vercel, choose Add New > Project, import it, and deploy. No settings needed.

Anyone with the site link can see the photos and video.
GitHub rejects files over 100 MB, so compress a large video first.
After changing photos, redeploy.

## Password
The default PIN is in `lib/auth.js`. A `SITE_PIN` environment variable in Vercel overrides it.
