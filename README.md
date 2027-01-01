# My engineering & art portfolio

[Home](https://karmera.github.io/AleezahPortfolio/) · [Projects](https://karmera.github.io/AleezahPortfolio/#/projects) · [Art](https://karmera.github.io/AleezahPortfolio/#/art) · [Deployment runs](https://github.com/Karmera/AleezahPortfolio/actions)

I’m keeping the homepage compact. Visitors can read my bio, open my résumé, browse projects, see three art highlights and email me. Three shooting stars mark each transition. The content should stay readable even with motion turned off.

## Before I send this with an application

- [ ] Check that the three-star version is live. If I still see the river, compare `src/App.jsx` and `src/pages/Gallery.css` with the three-star update. I can remove `src/components/River.jsx` once nothing imports it.
- [ ] Update my intro, bio, expected graduation and contact email. Check these against the résumé I’m submitting.
- [ ] Add my public résumé PDF and test **View résumé** in a private browser window.
- [ ] Put my strongest relevant project first. Give each visible project a cover, a clear description of my contribution and a result or current milestone.
- [ ] Add my own art, pick the homepage highlights and remove unused placeholders.
- [ ] Test the deployed site on my phone and laptop using the checklist below. Copy the live link into my application.

## Where I make changes

| What I’m changing | File or folder |
| --- | --- |
| Name, intro, email, sky and résumé path | `profile` in `src/pages/galleryData.js` |
| Project cards, detail pages and art entries | `projects` and `galleryData` in that same file |
| Bio, homepage order, résumé fallback, navigation and contact text | `src/App.jsx` |
| Gallery filters and masonry layout logic | `src/pages/Gallery.jsx` |
| Image and video display, enlarged viewer and keyboard controls | `src/components/GalleryLightbox.jsx` |
| Colors, typography, spacing, mobile rules and motion | `src/pages/Gallery.css` |
| Browser tab title | `index.html` |
| Deployment | `.github/workflows/pages.yml` |

**My path rule** — I put files in `public/assets/` and write only the part after that folder in the data file. I use lowercase filenames with hyphens and match the extension exactly.

| File I add | Value I enter |
| --- | --- |
| `public/assets/resume.pdf` | `resume: "resume.pdf"` |
| `public/assets/sky.webp` | `sky: "sky.webp"` |
| `public/assets/art/moon-study.webp` | `src: "art/moon-study.webp"` |
| `public/assets/projects/farm.webp` | `cover: "projects/farm.webp"` |

## My résumé and bio

I export a PDF with only the contact details I want public. I put it in the folder above and set the existing `profile.resume` field. Next time I can replace the PDF under the same name. If I leave the field empty, the button opens the printable résumé at `#/resume`. A misspelled filename breaks the link, so I always open the deployed PDF.

The printable résumé pulls project roles, contributions and results from my project list. Its education and skills are written separately in `Resume()`. When those change, I update that function, the bio in `Home()` and my PDF together.

## My project checklist

| Project | What I want to show |
| --- | --- |
| Apna Farm | A setup photo, a sensor reading and one decision I made using the data |
| Independent game | A gameplay clip, my pixel art and one interaction that conveys social anxiety |
| Krypto Labs | A prototype, a change I made after testing and the competition result |
| Lockheed Martin | A public description of my contribution. I’ll only include material approved for sharing. |
| CENTMED | A website screenshot, a gallery interaction and a brief explanation of my role |

To add a project, I duplicate one object inside `projects`, separate entries with commas and give it a unique lowercase `id`. I keep existing IDs stable because they appear in links I’ve shared. Array order controls both project lists and the printable résumé.

~~~js
{
  id: "project-name",
  title: "Project name",
  role: "My role · Year",
  summary: "What I built and who it helps.",
  work: "The part I personally designed, built or tested.",
  process: "One problem I encountered, what I tried and what changed.",
  tools: ["Tool one", "Tool two"],
  result: "",
  cover: "projects/example.webp",
  images: [
    { title: "Prototype", src: "projects/prototype.webp", alt: "Describe the prototype here" }
  ],
  link: ""
}
~~~

I replace the sample paths before committing. Optional fields can stay empty as `cover: ""`, `images: []`, `result: ""` or `link: ""`. For a demo or repository I use a full HTTPS URL and check that a visitor can open it without signing in.

## My art gallery

I put exports in `public/assets/art/`. In `galleryData`, I find the category and replace a blank entry in its `images` array. For more pieces I add another object separated by a comma.

~~~js
{ title: "Moon study", src: "art/moon-study.webp", alt: "A gold crescent above violet clouds" },
{ title: "Walk cycle", src: "art/walk.mp4", thumbnail: "art/walk.webp" }
~~~

- [ ] **2D Art** — finished illustrations and selected sketches.
- [ ] **Character Design** — character sheets, poses and expressions.
- [ ] **2D Animation** — short clips and storyboards.
- [ ] **3D Models** — renders, wireframes and turntable videos.
- [ ] **3D Animation** — a reel or motion study with a clear thumbnail.

I use WebP, JPG or PNG for stills and MP4 with H.264 for clips. I keep editable source files and large raw footage outside the public site. The viewer displays renders and video, so I export my Blender or Maya work first.

**How I pick the three highlights** — the homepage takes the first entry with a nonempty `src` from each category, then keeps the first three qualifying categories. To feature a 3D render, I move its category into the first three and put the render first. This also changes the order of the gallery filters.

A blank `src` leaves a visible placeholder. I delete unused entries and remove empty category objects if I want their filter buttons gone.

## My visual updates

- To use my own sky, I replace `public/assets/sky.webp`. I check how it crops on mobile and whether the text is readable. The `.sky` filter changes the image colors.
- I edit the palette under `:root` in `Gallery.css`. I keep the navy, violet and gold consistent across pages.
- I adjust the shooting stars with `.crossing`, `.shoot i` and `@keyframes shootAcross`. The original timing is 1.25 seconds with staggered starts. The hanging stars in the hero are separate.
- If I add a homepage section, I place `<ShootingStars/>` between sections in `Home()`. I keep the animation separate from the text so it can’t hide my work.

## How I preview and publish

From the repository root, where `package.json` lives, I use Node 22.12+ and run:

~~~sh
npm ci
npm run dev
~~~

I run `npm ci` on a fresh checkout or after dependency changes. For ordinary edits I just run `npm run dev` and open the local URL. I stop the server with Ctrl+C, then check the production build:

~~~sh
npm run build
npm run preview
~~~

I review the changed files in GitHub Desktop, commit the source and matching assets together, then push to `main`. I leave `node_modules/` and `dist/` out of the commit. The existing workflow builds and publishes automatically. I check **Actions → Publish portfolio** and open the deployment link after it succeeds.

If I’m editing on GitHub directly, I upload the media to the correct folder first, then edit the paths. I keep the repository’s working workflow when applying design updates.

### My final check on the live site

- [ ] Refresh the homepage, a project detail page and the art gallery. Check the links I plan to share.
- [ ] Open the résumé and confirm it’s the current version. Check that Contact opens an email addressed to me.
- [ ] Try each art filter. Open a still and a video, then test Previous, Next, Escape and Close.
- [ ] Scroll both ways on mobile and desktop. Check that the stars stay between sections, text fits, and Pause motion works.
- [ ] Check for missing media, placeholder text, private details and links that require permission.

### If something breaks

| What I see | My first check |
| --- | --- |
| Vite can’t resolve `./src/App.jsx` | Check that `src/App.jsx` exists with that exact capitalization beside the root-level `index.html` in the expected folder structure. |
| An image or PDF fails | Compare the committed filename with the path in `galleryData.js`, including case. Remove any leading slash or `public/assets/` prefix. |
| A build fails after editing content | Open the first failing step in Actions. Look for a missing comma, quote or bracket near the reported line. |
| The live site still looks old | Check that the latest commit deployed successfully, then hard-refresh or open a private window. |
| A layout change looks wrong | Revert the specific design commit, keep unrelated content changes and check the next deployment. |

## Later, when I have more work

- [ ] Add GitHub and LinkedIn links to the contact section once my profiles are ready.
- [ ] Add a dedicated featured-art list if I want the homepage order to differ from the gallery.
- [ ] Replace the starter background with my own illustration and add a matching favicon.
- [ ] Each semester, review my résumé, graduation date, project status and links. Before each application, reorder projects to suit the role.
