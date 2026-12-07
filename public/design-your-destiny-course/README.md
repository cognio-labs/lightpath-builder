# Design Your Destiny – Website Landing Page

Responsive static landing page built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` – page structure and course content
- `styles.css` – responsive visual design
- `script.js` – mobile navigation, curriculum/FAQ interactions and preview modal
- `assets/` – add approved images and brand assets here

## Before publishing (important)
1. Replace the two portrait placeholders in `index.html` with approved, high-resolution photographs of Sadguru Sakshi Shree. Do not use AI-generated lookalikes.
2. Replace the Science Divine text logo with the official logo file if available.
3. In `script.js`, set `COURSE_CONFIG.enrolUrl` to the real website checkout/registration URL.
4. Set `COURSE_CONFIG.previewVideoUrl` to a valid embeddable video URL, such as a YouTube `/embed/VIDEO_ID` URL.
5. Verify the 3h 27m total runtime and individual module durations against the live Udemy course before publishing.
6. Confirm that all course titles and descriptions match the final approved course content.
7. Add your privacy policy, terms, refund/cancellation policy and any required payment disclosures to the footer or checkout flow.

## Run locally
Open `index.html` in a browser. No build tools or package installation are required.

## Notes for the developer
- The page is responsive for desktop, tablet and mobile.
- Curriculum modules use native accessible `<details>` accordions.
- FAQ items are accordion-style.
- Mobile has a fixed bottom Enrol Now action.
- Replace placeholder copy/links before production launch.
