KAVIN PORTFOLIO (standalone version)  -  no install, no server needed
=====================================================================

RUN IT
------
Option 1: Unzip, then double-click  index.html   (opens in your browser).
Option 2: VS Code
   1. Unzip, then File > Open Folder... and choose this folder.
   2. Install the "Live Server" extension (VS Code will suggest it).
   3. Right-click index.html > "Open with Live Server".
   (Or simply right-click index.html > "Reveal in File Explorer" and double-click it.)
Works the same on phone: open the same http://<your-pc-ip>:5500 link from Live Server
while the phone is on the same Wi-Fi.

EDIT YOUR DETAILS
-----------------
Open  js/config.js  - name, email, LinkedIn, GitHub, about text, skills, education,
certifications and starting projects are all there. Save and refresh the browser.
Replace  resume/Kavin_Resume.pdf  with your real resume (keep the file name).
Colours and fonts: CSS variables at the top of css/style.css.

WHAT WORKS
----------
- All 8 sections, dark/light toggle, animations, mobile menu, responsive layouts.
- Resume download button.
- Admin panel: click "Admin" in the footer (or add #admin to the address).
  Default passcode: admin123  (change adminPasscode in js/config.js).
  * Projects: add, edit, delete, reorder, mark featured. Changes appear on the page at once.
  * Export / Import projects as JSON, and reset to the defaults in config.js.
  * Messages: inbox for contact-form messages (mark read, reply by email, delete, export).
- Contact form: validates, blocks bots, saves the message, and gives a one-click
  "send from your email app" link.

IMPORTANT LIMITS (this version has no server)
---------------------------------------------
- Admin edits and saved messages live in YOUR browser (localStorage). Visitors on other
  devices do not see your admin changes. To publish changes for everyone, click
  "Export JSON" and copy the projects into the "projects" list in js/config.js.
- The admin passcode is only a convenience lock, not real security (anyone can read
  config.js). Do not treat it as protection.
- For contact messages to reach your inbox from real visitors, create a free form
  endpoint (Formspree.io or Web3Forms.com) and paste its URL into
  settings.formEndpoint in js/config.js.
- Fonts load from Google Fonts when online; offline it falls back to system fonts.

PUT IT ONLINE (free)
--------------------
Drag the whole folder onto netlify.com/drop, or push it to GitHub and enable GitHub Pages.
Need real login security + a database? Use the Flask + MongoDB version instead.
