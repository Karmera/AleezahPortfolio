# My homepage update

I merge the src folder into my existing repository, keeping the folder paths. I replace App.jsx and pages/Gallery.css and add pages/experience.js. I keep galleryData.js, my other files, my public assets and my working GitHub workflow. I review any changes I have made to the two replaced files before overwriting them.

## What I edit

- My opening sentence now lives in src/pages/experience.js under introduction. The longer About me paragraphs are in Home() in src/App.jsx.
- For each role I put an image in public/assets/projects/ and set image to "projects/example.webp" in experience.js. I write a short description in alt. I keep the id matched to the corresponding project. Empty image fields reuse the project cover and otherwise show a labeled placeholder.
- My résumé, art and project information still live in src/pages/galleryData.js. I check my dates and update both lists if my roles change.
- I preview with npm run dev. I check the short introduction, the résumé, each experience image, all project links and the contact email. On mobile I check the stacked images. I check Pause motion and keyboard navigation too.
- I run npm run build before committing the three source files together. I check the deployment under Actions after pushing to main.
