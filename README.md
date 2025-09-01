# Automation Portfolio (with Project Gallery)

This is a minimalist, responsive portfolio for an **Automation Specialist**. Projects open a **modal gallery** with multiple screenshots and extended details.

## Add your screenshots

1. Put your images in `assets/projects/`. (JPG/PNG/SVG are fine.)
2. Open `script.js` and edit the `PROJECTS` object:
   - `images`: array of paths to your screenshots.
   - `title`, `desc`, `tools`, `links` as needed.
3. The first image in `images` is used as the **card preview** (set in the HTML here; you can also have JS inject it).

### Example
```js
const PROJECTS = {
  'crm-slack': {
    title: 'CRM → Slack Deal Alerts',
    desc: '...',
    tools: ['Zapier', 'HubSpot API', 'Slack'],
    links: { case: 'https://your-site/case', live: 'https://github.com/you/repo' },
    images: [
      'assets/projects/crm-slack-1.jpg',
      'assets/projects/crm-slack-2.jpg'
    ]
  }
}
```

## Replace defaults
- In `index.html`, set your name, email, and social links.
- Optional: change the accent color using the **Accent** button or make green default by setting `<body class="theme-green">`.

## Deploy
- Push to a GitHub repo and enable **GitHub Pages** (Settings → Pages).

© 2025 Your Name
