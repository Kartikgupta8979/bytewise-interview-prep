# ByteWise — Technical Interview Prep

A responsive, beginner-friendly technical interview preparation website built with **HTML, CSS, and vanilla JavaScript**. It is designed as a student portfolio project and can be hosted directly with GitHub Pages.

## What's included

- **Role explorer:** six starting paths — Software Developer, Frontend Developer, Backend Developer, Data Analyst, Cybersecurity Analyst, and QA / Test Engineer.
- **Role details:** recommended skills, common interview stages, and starter questions for each path.
- **Practice room:** switch between roles and difficulty levels, reveal a suggested answer approach, and move through questions.
- **Confidence guide:** communication, discipline, body language, honesty, and the STAR method for behavioural questions.
- **30-day roadmap:** four practical weekly stages, from fundamentals to mock interviews.
- **Personal checklist:** preparation tasks for before, during, and after an interview. Checked tasks are saved in the browser using `localStorage`.
- **Responsive layout:** desktop, tablet, and mobile-friendly navigation and cards.

## Run it locally

1. Download or clone this repository.
2. Open `index.html` in a browser.
3. That's it — no package installation or build step is required.

## Publish with GitHub Pages

1. Create a new repository on GitHub (for example, `bytewise-interview-prep`).
2. Upload `index.html`, `style.css`, `script.js`, and this `README.md` to the repository's root folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. After GitHub finishes publishing, the Pages URL will appear in the same section.

## Customise the project

- Edit role information and practice questions in the `roleData` array near the top of `script.js`.
- Update the preparation checklist in the `checklistGroups` object in `script.js`.
- Adjust colours, spacing, and responsive breakpoints in `style.css` using the CSS variables near the top of the file.
- Change the project name, text, and page sections in `index.html`.

## Notes

- The question bank is a learning starter set, not a guarantee of what a particular employer will ask. Interview formats vary by company and role.
- Checklist progress is stored only in the current browser on the current device. It is not connected to an account or cloud database.
- Google Fonts are loaded from Google Fonts when an internet connection is available. The page uses fallback system fonts if they cannot load.

## Future ideas

A next version could add user accounts, a larger question bank, coding challenges with an editor, resume feedback, timed mock interviews, and a database-backed progress dashboard.

---

Made as a student learning project. Keep learning, keep building.
