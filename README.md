# MD Mofasel Hossain – Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Contact form (EmailJS)

To enable the contact form, create a `.env` file with your EmailJS credentials:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these from [EmailJS](https://www.emailjs.com/).

## Assets

Add your images to `public/images/`:

- `profile.jpg` – About section
- `projects/*.jpg` – Featured project screenshots
- `gallery/*.jpg` – Design gallery
- `testimonials/*.jpg` – Client photos (optional; placeholders used if missing)

## Deploy

Deploy the `dist` folder to Vercel or Netlify.
