# Usama Khan | Portfolio

[Visit the portfolio](https://usamakhandev3184.github.io/usama-portfolio/home)

A responsive portfolio covering web development, e-commerce and digital marketing. Built with HTML, CSS and vanilla JavaScript.

## Explore the work

- [Case studies and source code](https://usamakhandev3184.github.io/usama-portfolio/projects) include ShopZone, a task manager and a Shopify image workflow.
- Try the [skincare storefront](https://usamakhandev3184.github.io/usama-portfolio/ecommerce-store), [expense tracker](https://usamakhandev3184.github.io/usama-portfolio/expense-tracker) or [property finder](https://usamakhandev3184.github.io/usama-portfolio/real-estate). All three are interactive samples with illustrative data and require no sign-up.
- [Compare service plans](https://usamakhandev3184.github.io/usama-portfolio/plans) or [discuss a project](https://usamakhandev3184.github.io/usama-portfolio/contact#brief).

## Local preview

Open `index.html` directly or serve the repository root as a static site. No package installation or build command is needed.

The homepage lives in home.html. The root and old index.html links forward visitors to /home on GitHub Pages. Use extension-free relative links in page markup. The shared routes.js adapts them for offline previews and keeps legacy links working. When moving to a different host, review the hostname in index.html, routes.js and projects.js.

## Project structure

- Eight HTML pages share styles in `style.css` and interaction logic in `main.js`.
- `projects.js` contains case studies and `showcase.js` controls the animated gallery.
- The portfolio includes three interactive examples with illustrative data. They run in the browser and do not process payments, send enquiries or make reservations.
- The [contact form](https://usamakhandev3184.github.io/usama-portfolio/contact) posts directly to FormSubmit with the default reCAPTCHA check and a honeypot. The service emails enquiries to the portfolio owner and retains copies for 30 days. The portfolio has no database.
- To activate email delivery, submit a test from the hosted site, complete any security check and click Activate Form in the recipient inbox. Check spam if necessary. Keep the activation link private. Verify delivery with a second test after activation.
- Scheduling and feedback prepare drafts for visitors to send. Meeting requests require manual confirmation. The scheduler uses booking.js and enquiries.css and keeps the draft in session storage in the current tab. Use Clear draft to discard it.

Hosting target: GitHub Pages, main branch, repository root. If moving to a new domain, update the canonical and Open Graph URLs, structured data, robots.txt and sitemap.xml.
