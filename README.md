# Mahammad Basha Shaik — Portfolio Website

A responsive, modern developer portfolio built for **Mahammad Basha Shaik** (Java Full Stack Developer). Designed with a dark editorial aesthetic, smooth interactions, and zero build dependencies so it runs anywhere instantly.

## Highlights

- **Projects Modal** — Click either project card to inspect full details, tech stack, and key features.
- **Filterable Skills** — Filter technical skills across *Languages*, *Java & Backend*, *Frontend*, and *DB & Tools*.
- **Interactive UI** — Fixed glass navbar with active section highlight, scroll progress indicator, parallax portrait, subtle 3D card tilt, and toast notifications.
- **Recruiter-Ready** — Direct PDF resume download, one-click email copy, LinkedIn link, and static-host-safe contact form.
- **Zero Dependencies** — Pure HTML5, CSS3, and vanilla JavaScript (no `npm install` or build step needed).

## Project Structure

```text
.
├── index.html                          # Main semantic HTML5 page
├── css/
│   └── style.css                       # Responsive styles, theme tokens, animations
├── js/
│   └── main.js                         # Navigation, filters, modal, contact handling
├── assets/
│   ├── images/
│   │   └── profile.jpg                 # Portfolio profile photo (properly framed)
│   ├── favicon.svg                     # Site icon
│   └── Mahammad_Basha_Shaik_Resume.pdf # Resume PDF
├── .gitignore
├── .nojekyll                           # Ensures clean GitHub Pages serving
└── README.md
```

## Run Locally

Simply open `index.html` in any modern browser — or run a local server if you prefer:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### Deploy Free with GitHub Pages

1. Go to your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then click **Save**.
4. Your portfolio will be live at `https://<your-username>.github.io/<your-repo-name>/`.

## Optional: Direct Contact Form Submissions

By default, submitting the contact form opens the visitor's email client with a pre-filled draft addressed to `mahammadbashashaik143@gmail.com` so it works out of the box on GitHub Pages.

If you'd like direct form submissions without opening an email app:
1. Create a free form at [Formspree](https://formspree.io/).
2. Paste your endpoint URL into `FORMSPREE_ENDPOINT` at the top of `js/main.js`.

## Contact

- **Email:** mahammadbashashaik143@gmail.com
- **Phone:** +91 8519846250
- **LinkedIn:** [Mahammad Basha Shaik](https://www.linkedin.com/in/mahammad-basha-shaik-9276b632)
- **Location:** Proddatur, Andhra Pradesh, India
