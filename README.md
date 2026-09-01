# Kiseru Orphanage Centre Website

A responsive, multi-page humanitarian NGO website built with **HTML5, CSS3, vanilla JavaScript ES6, Bootstrap 5, Bootstrap Icons and Google Fonts**. No framework, build process or backend is required.

## Pages

This is a true professional multi-page static website. Major organizational sections each have their own URL:

- `index.html` — Home
- `about.html` — About Us overview
- `history.html` — History
- `vision-mission.html` — Vision and Mission
- `programs.html` — Programs
- `projects.html` — Projects
- `services.html` — Services
- `impact.html` — Impact
- `gallery.html` — Gallery with filters and lightbox
- `news-events.html` — News and Events
- `success-stories.html` — Success Stories
- `partners.html` — Partners
- `governance.html` — Governance structure
- `board-trustees.html` — Board of Trustees
- `management-team.html` — Management Team
- `strategic-goals.html` — Strategic Goals
- `donate.html` — Donation enquiry
- `volunteer.html` — Volunteer
- `faq.html` — Frequently Asked Questions
- `contact.html` — Contact Us
- `privacy-policy.html` — Privacy Policy
- `terms-conditions.html` — Terms and Conditions

## Project structure

```text
kiseru-orphanage-centre/
├── index.html
├── about.html
├── programs.html
├── gallery.html
├── donate.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── kiseru-logo.jpg            # supplied original logo
│   ├── kiseru-logo.png            # transparent working crop
│   ├── kiseru-mark.png            # navigation mark
│   └── *.jpg                      # generated illustrative image assets
└── assets/
    ├── image-prompts.md
    └── vendor/                    # locally hosted Bootstrap, icons and icon font
        ├── bootstrap.min.css
        ├── bootstrap.bundle.min.js
        └── bootstrap-icons.css
```

## Run locally

### Option 1 — Open directly
Open `index.html` in a modern browser. Navigation and all local image assets will work.

### Option 2 — Serve locally (recommended)
From this project directory, run one of the following:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

Or, if Node.js is installed:

```bash
npx serve .
```

## Production checklist before publishing

1. **Contact details:** Add Kiseru’s official verified email address, phone/WhatsApp number and social profile URLs. No invented contact details are included in this version.
2. **Form delivery:** Connect the contact and donation-enquiry forms to a secure server-side endpoint or approved form provider. The current JavaScript acknowledges valid forms locally and intentionally does not transmit visitor data.
3. **Giving instructions:** Add confirmed payment methods only after verification by authorised Kiseru leadership. The donation page intentionally does not collect payment details.
4. **Safeguarding imagery:** See `assets/image-prompts.md`. Replace the illustrative generated imagery with consent-led, safeguarding-approved photography where appropriate.
5. **SEO publication:** Replace relative Open Graph image paths with absolute HTTPS URLs when the public domain is known. Add an XML sitemap, robots.txt and analytics/cookie notice if applicable.
6. **Accessibility review:** Test using keyboard navigation, screen readers and the organisation’s final content at desktop, tablet and mobile widths.

## Design highlights

- Palette based on the supplied logo: trust-building navy and warm humanitarian orange.
- Responsive Bootstrap grid, mobile hamburger navigation and visible focus states.
- Bootstrap, Bootstrap Icons and its icon font are hosted locally, so the responsive grid and mobile menu do not depend on a CDN connection.
- Lazy-loading local image assets, semantic page landmarks and descriptive alt text.
- Reduced-motion support, scroll reveal effects, gentle hero parallax and back-to-top control.
- Gallery filtering and an accessible keyboard lightbox (`Esc`, `Left Arrow`, `Right Arrow`).
- No fabricated beneficiary counts or unverified financial claims.
