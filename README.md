# Yap Wai Hong - Portfolio Website

A modern, 3D-animated personal portfolio website built with React, Three.js, and TailwindCSS. This portfolio showcases my work, skills, and experience as a Software Engineer.

## 🚀 Features

- **3D Animated Hero Section** - Interactive 3D scene with floating geometry and particles
- **Dark Neon Theme** - Modern dark theme with neon accents
- **Smooth Animations** - GSAP and Framer Motion animations throughout
- **Responsive Design** - Fully responsive for mobile, tablet, and desktop
- **Tech Stack Showcase** - Interactive 3D badges for all technologies
- **Experience Timeline** - Animated vertical timeline for work and education
- **Contact Form** - Validated contact form with smooth animations
- **SEO Optimized** - Complete meta tags and Open Graph support

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Three.js / React Three Fiber** - 3D graphics
- **Framer Motion** - Animations
- **TailwindCSS** - Styling
- **GSAP** - Advanced animations
- **React Router** - Navigation

## 📦 Installation

1. **Clone or download this project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Replace the resume file:**
   - Place your actual `Resume.pdf` file in the `public/` directory
   - The resume button in the navbar will link to this file

## 🎮 Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🚀 Deployment

### Vercel (One-Click Deploy)

1. **Push your code to GitHub**

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Vite and configure settings

3. **Configure build settings:**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Deploy!** - Click "Deploy"

The `vercel.json` file is already configured for single-page application routing.

### Alternative Deployment Platforms

- **Netlify**: Similar to Vercel, just connect your GitHub repo
- **GitHub Pages**: Use the `gh-pages` package
- **AWS Amplify**: Connect your repository

## 📝 Customization

### Personal Information

All personal data is stored in `src/constants/index.js`. Update the following:

- `personalInfo` object - Name, email, phone, location, LinkedIn
- `navLinks` - Navigation menu items
- `services` - Services you offer
- `technologies` - Your tech stack badges
- `experiences` - Work experience
- `education` - Education history
- `projects` - Your projects

### Colors & Theme

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  primary: "#050816",      // Main background
  secondary: "#aaa6c3",    // Secondary text
  tertiary: "#151030",     // Card backgrounds
  neon: "#915eff",         // Accent color
}
```

### 3D Models

The 3D hero uses procedurally generated geometry. To replace with custom models:

1. Add your GLB/GLTF files to `public/models/`
2. Import and use in `src/components/Hero3D.jsx`
3. Use `@react-three/drei`'s `useGLTF` hook

### SEO & Meta Tags

Update SEO information in `index.html`:

- Update `<title>` tag
- Update Open Graph meta tags
- Add a preview image (`preview.png`) to the `public/` folder

## 📁 Project Structure

```
portfolio-yap/
├── public/
│   ├── resume.pdf          # Your resume PDF
│   └── vite.svg            # Favicon
├── src/
│   ├── components/         # Reusable components
│   │   ├── CanvasLoader.jsx
│   │   ├── Hero3D.jsx
│   │   ├── Navbar.jsx
│   │   └── TechBadge.jsx
│   ├── constants/          # Data and constants
│   │   └── index.js
│   ├── hoc/                # Higher-order components
│   │   └── SectionWrapper.jsx
│   ├── pages/              # Page components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Tech.jsx
│   ├── utils/              # Utility functions
│   │   └── motion.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## 🎨 Performance Optimization

### Lighthouse Recommendations

1. **Image Optimization**: Compress all images before adding
2. **Code Splitting**: Already implemented via Vite
3. **Lazy Loading**: 3D components load asynchronously
4. **Font Optimization**: Poppins font loads from Google Fonts

### Additional Tips

- Replace placeholder images with optimized WebP format
- Use CDN for static assets if needed
- Enable Gzip compression on your hosting provider
- Add caching headers (handled by Vercel automatically)

## 🔧 Environment Setup

No environment variables are required for the basic setup. If you want to add:

- Contact form backend endpoint
- Analytics tracking
- Other third-party services

Create a `.env` file:

```env
VITE_CONTACT_API_URL=https://your-api-endpoint.com
VITE_ANALYTICS_ID=your-analytics-id
```

Access via `import.meta.env.VITE_CONTACT_API_URL`

## 📧 Contact Form

The contact form currently shows a success message. To connect to a backend:

1. Create an API endpoint (e.g., using Vercel Serverless Functions, Netlify Functions, or a custom backend)
2. Update `src/pages/Contact.jsx` `handleSubmit` function
3. Add the API URL to environment variables

### Example with Vercel Serverless Function:

Create `api/contact.js`:

```javascript
export default async function handler(req, res) {
  // Handle form submission
  // Send email, save to database, etc.
  res.status(200).json({ success: true });
}
```

Then update the contact form to POST to `/api/contact`.

## 🤝 Contributing

This is a personal portfolio, but suggestions and improvements are welcome!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Yap Wai Hong**

- Email: waihonggt@gmail.com
- LinkedIn: [Yap Wai Hong](https://www.linkedin.com/in/yap-wai-hong-4a023133a/)
- Location: Kuala Lumpur, Malaysia

## 🙏 Acknowledgments

- Three.js community for amazing 3D resources
- React Three Fiber for seamless React + Three.js integration
- All the open-source contributors whose packages made this possible

---

Built with ❤️ using React, Three.js, and Vite

