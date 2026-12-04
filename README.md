# Themistoklis Blioumis — Portfolio

Responsive personal portfolio built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — portfolio content and structure
- `style.css` — styling, responsive layout, animations and theme
- `script.js` — project cards, filters, navigation, theme toggle and cursor interactions
- `CV_English.pdf` — the final CV supplied for this portfolio

- `cv.html` — browser-compatible CV preview page
- `cv-preview.png` — preview image rendered from the original PDF

## Preview locally
Keep all six website files in the same folder and open `index.html`.
The CV preview opens a normal HTML page in the same tab, with a direct PDF download and an original PDF link. If the CV changes, regenerate `cv-preview.png` from the updated PDF.

## Publish with GitHub Pages
1. Open the public repository `blioumis.github.io` under the `blioumis` GitHub account.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. Confirm that `index.html`, `style.css`, `script.js`, `CV_English.pdf`, `cv.html` and `cv-preview.png` are all at the repository root.
4. Commit and push to the `main` branch.
5. In GitHub, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

The CV controls use ordinary links instead of Blob URLs or pop-ups. The browser may handle PDF downloads according to its own settings. Keep the standalone PDF and its matching preview image in the repository root.

## Notes
- Contact details, education, skills, projects, seminar and language proficiency are based on the final CV supplied.
- The current 6th-year study status is based on the user's latest confirmation.
- Each of the ten project cards links directly to its corresponding GitHub repository.
- The profile displays age only, not the full date of birth.
- The site has no backend and does not collect visitor information.
