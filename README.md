# Aleezah Ahmad • Engineering and art

## Publish to GitHub Pages
1. Unzip and put the contents at the root of a GitHub repository on main. Include the hidden .github folder. On Mac use Cmd + Shift + . to see hidden files, or use GitHub Desktop to commit the entire folder.
2. Under Settings → Pages select GitHub Actions as the source.
3. Under Actions → Publish portfolio choose Run workflow on main. The deployment job links to the site. Each later push to main rebuilds it.
4. Check the contact email and internship content before publishing. Everything committed to a public repository can be seen by others.

## Preview
Use Node 22.12+ and run npm ci then npm run dev from this folder. For a production test run npm run build then npm run preview. Open the URL that Vite prints.

## Edit your work
Use src/pages/galleryData.js for profile, projects, art, résumé and image paths. Paths are relative to public/assets. File names are case sensitive. Keep quotes and commas intact.

- Replace public/assets/sky.webp with your own WebP of the same name, or change profile.sky. For unfiltered colors remove the filter on .sky in src/pages/Gallery.css.
- Put a file in public/assets/art, then replace an entry in images with the appropriate example below. Duplicate the entry for additional works. Empty src fields show decorative placeholders. Remove unused entries before sharing.
- For projects, set cover to "projects/drone.jpg" after adding that image to public/assets/projects. Add images or clips inside the project's images array using the same format. Set link to a full URL. Leave optional fields empty to hide them.
- To link a résumé, put resume.pdf in public/assets and change profile.resume to "resume.pdf".

~~~js
{title:"Moon study", src:"art/moon.png", alt:"Gold crescent over a violet skyline"},
{title:"Walk cycle", src:"art/walk.mp4", thumbnail:"art/walk.jpg"},
~~~

Use browser-compatible MP4 (H.264) or WebM. The thumbnail is optional. For 3D work use renders and turntable videos. The viewer supports Escape and previous/next controls. The motion toggle starts disabled for viewers who prefer reduced motion.

## Structure
React + Vite with HashRouter for project subpaths. Adapted from the CENTMED B masonry gallery structure. App.jsx contains the routes and project pages. Gallery.jsx handles filters and columns. GalleryLightbox.jsx handles media and the dialog. Gallery.css holds the color variables and motion keyframes. The starter sky is generated decorative art. No CENTMED photos are included.
