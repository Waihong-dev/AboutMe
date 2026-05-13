# Quick Start Guide

Get your portfolio website up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages (React, Three.js, TailwindCSS, etc.)

## Step 2: Add Your Resume

1. Delete `public/RESUME_README.txt`
2. Place your `resume.pdf` file in the `public/` folder

## Step 3: Customize Your Information

Edit `src/constants/index.js` to update:
- Personal info (name, email, phone, location)
- LinkedIn URL
- Work experience
- Education
- Projects
- Tech stack

## Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Step 5: Test Production Build

```bash
npm run build
npm run preview
```

This builds and tests the production version locally.

## Step 6: Deploy!

See `DEPLOYMENT.md` for detailed deployment instructions.

**Quick Vercel Deploy:**
1. Push code to GitHub
2. Go to vercel.com
3. Import your repository
4. Click Deploy!

## Optional: Customization

### Change Colors
Edit `tailwind.config.js` - update the `colors` object

### Add Projects
Edit `src/constants/index.js` - add entries to the `projects` array

### Update 3D Scene
Edit `src/components/Hero3D.jsx` - modify the 3D geometry

## Need Help?

- Check `README.md` for detailed documentation
- See `DEPLOYMENT.md` for deployment help
- Review code comments in source files

---

That's it! Your portfolio is ready to go! 🎉

