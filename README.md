# Hafeez Shaik
Next.js and TypeScript static portfolio. Use Node 24 and npm ci, then npm run dev. Run npm run build and deploy the out directory to a static host with directory index support. For a local production preview use npx serve out.

Edit app/page.tsx for the homepage and app/data/projects.ts for case studies. Keep the six client projects before the two personal stories. Replace public/Shaik-Hafeez-CV.pdf to update the downloadable resume. If moving domains set NEXT_PUBLIC_SITE_URL without a trailing slash before building and update app/robots.txt. The default canonical domain is hafeezsh.vercel.app.

The hero art is an original AI-generated illustration. Manrope and Anton licenses are under public. Three.js projection, GSAP ScrollTrigger and synthesized ambience are local. Sound starts only on interaction. Reduced motion preferences disable movement.

## Motion
The flight mesh and camera projection live in app/flight.ts. Canvas 2D draws the projected faces using the Three.js camera and vectors. The full-screen chapters use CSS 3D transforms and GSAP ScrollTrigger in app/Sequence.tsx. The phone, pipeline and watch are illustrative models, not client screenshots. Scroll through the chapters or select a dot on the right. The project index links directly to the case studies. For reduced-motion preferences the camera holds its opening pose, the work link leads to the archive, and the photo strip scrolls manually.

## Gotham skyline

Use the Skills link to select a district or drag horizontally on the map. Each of the 51 skills from the original portfolio has a tower. The four levels in app/data/skills.ts determine tower height. Original project associations are supplemented with explicit evidence in the case studies. No client claim is added to a skill without project evidence. The directory below the map exposes every skill without relying on pointer input. Keep the skill order stable because the project pages link to numeric tower anchors.

app/city.ts uses a Three.js scene, box meshes, camera and raycaster. Canvas 2D draws the projected architecture. app/Motion.tsx adds GSAP scroll entrances to the home page and all case files. All new panorama art is illustrative. Check reduced-motion preferences when testing.

## Portrait sequence
The two supplied portraits are stored locally in public. The opening uses a soft SVG mask, then scrolls to the 3D signal and original product sequence. Beyond Code reveals the second portrait before the six-photo reel. On screens at least 620px tall with motion enabled, the skills section advances through six districts on scroll. Drag horizontally to rotate or select a skill directly. Use All skills or Skip to case files for direct access. With sound enabled, each district has a different synthesized note.

## Cinematic chapters
app/Reel.tsx and app/reel.css control the opening, city route, left-to-right project gallery, career timeline and closing light. public/files.webp is a 3 × 3 sheet of illustrative artwork. public/beacon.webp is the closing backdrop. Deep links skip the opening. Reduced motion and short screens use stacked sections.

## Blood moon
The opening uses bloodrise.webp and the closing skyline uses lastlight.webp. Both are original illustrations. The bat in nocturne.webp supplies the texture for the flight mesh and the mark in the header. app/flight.ts projects the shoulder, wrist, body and curved membrane onto the canvas. app/moon.css applies a brushed finish to live, selectable text. Keep the lowercase asset names on Linux.

## After Hours
app/Moments.tsx controls the six-photo print sequence and full-screen viewer. Edit beats to change hold times. The opening chapter rail covers the portrait, signal, phone, layers and watch. The titanium handset and its publishing interface are illustrative. The contact scene uses the original beacon.webp with a moving beam. app/cuts.css contains the responsive styles.

## Citizen Watch
The Citizen scene in app/Sequence.tsx uses an illustrative watch render in public/citizen.webp with a fixed date window. Separate hour, minute and second hands run from a display time of 10:10:20. app/sequence.css places them on the spindle. The demo does not display local time or represent a specific model number.

## Employer wordmarks and portrait
The Experience headings use the companies' own dark-background SVGs, stored locally.
- https://www.wearebarbarian.com/images/lockup.svg
- https://evergent.com/wp-content/uploads/2026/02/Evergent-Logo-2.svg

The portrait in app/Sequence.tsx shares the opening grid with the introduction. On phones and portrait tablets up to 1100px wide, app/moon.css fits the 1122 × 1402 image into the remaining space below the header and above the copy. The flight camera follows the portrait layout in app/flight.ts.
