# Deployment Guide

## Quick Deployment Checklist

### Pre-Deployment

- [ ] Replace `public/RESUME_README.txt` with your actual `resume.pdf` file
- [ ] Update all personal information in `src/constants/index.js`
- [ ] Verify all links (LinkedIn, GitHub, etc.) are correct
- [ ] Add a preview image (`preview.png`) to `public/` for social media sharing
- [ ] Test the site locally with `npm run dev`
- [ ] Run a production build test: `npm run build && npm run preview`

### Vercel Deployment (Recommended)

#### Method 1: GitHub Integration (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite - no configuration needed!
   - Click "Deploy"

3. **Configure Domain (Optional):**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

#### Method 2: Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** - Vercel will guide you through the process

### Netlify Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy options:**
   - **Drag & Drop**: Drag the `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop)
   - **Git Integration**: Connect your GitHub repo on Netlify
   - **CLI**: `npm install -g netlify-cli && netlify deploy --prod`

3. **Configure redirects:**
   Create `public/_redirects`:
   ```
   /*    /index.html   200
   ```

### GitHub Pages Deployment

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist",
       "homepage": "https://yourusername.github.io/portfolio"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

### Environment Variables (If Needed)

If you add backend functionality later, set environment variables:

**Vercel:**
- Project Settings → Environment Variables

**Netlify:**
- Site Settings → Build & Deploy → Environment

Access in code: `import.meta.env.VITE_YOUR_VAR`

## Performance Optimization

### After Deployment

1. **Run Lighthouse Audit:**
   - Open Chrome DevTools
   - Lighthouse tab → Generate report
   - Aim for 90+ scores

2. **Optimize Images:**
   - Compress images before adding
   - Use WebP format
   - Lazy load images

3. **Enable Compression:**
   - Vercel: Automatic
   - Netlify: Automatic
   - Other hosts: Enable Gzip/Brotli

4. **CDN Configuration:**
   - Vercel/Netlify: Automatic global CDN
   - Custom setup: Configure Cloudflare or similar

## Analytics Setup (Optional)

### Google Analytics

Add to `index.html` before `</head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Vercel Analytics

1. Install: `npm install @vercel/analytics`
2. Add to `src/main.jsx`:
   ```javascript
   import { Analytics } from '@vercel/analytics/react';
   
   ReactDOM.createRoot(document.getElementById('root')).render(
     <React.StrictMode>
       <App />
       <Analytics />
     </React.StrictMode>
   );
   ```

## Contact Form Backend (Optional)

### Option 1: Vercel Serverless Function

Create `api/contact.js`:

```javascript
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  const { name, email, message } = req.body;
  
  // Add your email service here (SendGrid, Nodemailer, etc.)
  // Or save to database
  
  return res.status(200).json({ success: true });
}
```

Update `src/pages/Contact.jsx` to POST to `/api/contact`.

### Option 2: Form Services

- **Formspree**: Free tier available
- **EmailJS**: Direct email sending
- **Web3Forms**: Simple form backend

## Troubleshooting

### Build Fails

- Check Node.js version (requires 18+)
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for import errors in console

### 3D Not Loading

- Check browser console for errors
- Verify Three.js dependencies installed
- Some browsers may need WebGL support

### Routes Not Working

- Ensure `vercel.json` (or equivalent) is configured for SPA routing
- Check that all routes redirect to `index.html`

### Images Not Showing

- Verify paths start with `/` for public assets
- Check file names match exactly (case-sensitive)
- Ensure files are in `public/` directory

## Post-Deployment

- [ ] Test all links and navigation
- [ ] Verify resume downloads correctly
- [ ] Test contact form (if backend added)
- [ ] Check mobile responsiveness
- [ ] Verify SEO meta tags in view source
- [ ] Test social media preview (Open Graph)
- [ ] Set up monitoring (optional)
- [ ] Enable HTTPS (automatic on Vercel/Netlify)

## Support

For issues:
1. Check the main README.md
2. Review console errors
3. Check Vercel/Netlify deployment logs
4. Verify all dependencies are installed

---

Happy deploying! 🚀

