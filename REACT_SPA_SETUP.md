# React SPA Setup & Deployment Guide

**For:** Masti Pav Bhaji  
**Framework:** React 19 + Vite 8  
**Type:** Single Page Application (SPA)

---

## Quick Start

### 1. Install & Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

### 2. Build for Production

```bash
# Create optimized production build
npm run build

# Output: dist/ folder with all static files

# Preview production locally
npm run preview
```

### 3. Deploy

```bash
# Push code to GitHub
git add .
git commit -m "React SPA migration complete"
git push

# Then deploy dist/ folder to:
# - Netlify
# - Vercel
# - GitHub Pages
# - Render (static site)
# - Traditional web hosting
```

---

## Project Structure

```
src/
├── pages/
│   └── Home.jsx              # Main page (all content)
├── components/
│   └── ui/                   # Radix UI components
├── hooks/
│   └── use-mobile.jsx        # Mobile detection
├── lib/
│   └── utils.js              # Utilities (cn)
├── assets/
│   ├── hero-pavbhaji.jpg     # Images
│   ├── menu-*.jpg
│   └── gallery-*.jpg
├── App.jsx                   # Root component
├── main.jsx                  # Entry point
└── styles.css                # Tailwind CSS
```

---

## Development

### Hot Module Replacement (HMR)
- File changes auto-refresh in browser
- State preserved during refresh
- Very fast development experience

### Debugging
```bash
# Open browser DevTools (F12)
# - Console: check for errors
# - Network: check asset loading
# - Elements: inspect DOM
# - Performance: profile if slow
```

### Linting & Formatting
```bash
# Check for errors
npm run lint

# Auto-format code
npm run format
```

---

## Adding Features

### Add a New Page

1. **Create page component:**
   ```jsx
   // src/pages/About.jsx
   export default function About() {
     return <div>About page</div>
   }
   ```

2. **Add routing (install react-router-dom first):**
   ```bash
   npm install react-router-dom
   ```

3. **Update App.jsx:**
   ```jsx
   import { BrowserRouter, Routes, Route } from 'react-router-dom'
   import Home from './pages/Home'
   import About from './pages/About'

   export default function App() {
     return (
       <BrowserRouter>
         <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/about" element={<About />} />
         </Routes>
       </BrowserRouter>
     )
   }
   ```

### Use UI Components

All Radix UI components available in `src/components/ui/`:

```jsx
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function MyComponent() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  )
}
```

### Add API Calls

```jsx
import { useEffect, useState } from 'react'

export default function MyComponent() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Loading...</div>
  return <div>{JSON.stringify(data)}</div>
}
```

### Add Forms with Validation

```bash
npm install react-hook-form
```

```jsx
import { useForm } from 'react-hook-form'

export default function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => console.log(data)

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: true })} />
      {errors.email && <span>Required</span>}
      <button type="submit">Submit</button>
    </form>
  )
}
```

---

## Deployment

### Netlify (Easiest for SPA)

1. **Push to GitHub:**
   ```bash
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to netlify.com
   - Click "New site from Git"
   - Select your repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy"

3. **Create netlify.toml:**
   ```toml
   [[redirects]]
   from = "/*"
   to = "/index.html"
   status = 200
   ```

4. **Done!** Site automatically updates on each push

### Vercel (Next.js company - great SPA support)

1. **Go to vercel.com**
2. **Import project** - auto-detects Vite
3. **Configure** - already set for Vite
4. **Deploy** - one click
5. **Auto-updates** - on each git push

### GitHub Pages

1. **Update vite.config.js:**
   ```js
   export default defineConfig({
     base: '/masti-pav-bhaji/',  // if not root
     // ...
   })
   ```

2. **Add deploy script to package.json:**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && git add dist && git commit -m 'Deploy' && git push"
     }
   }
   ```

3. **Settings → Pages → Deploy from branch**
   - Select: main
   - Folder: /root
   - Save

### Render (Free tier available)

1. **Create render.yaml in root:**
   ```yaml
   services:
     - type: static_site
       name: masti-pav-bhaji
       buildCommand: npm install && npm run build
       staticPublishPath: dist
   ```

2. **Push to GitHub**

3. **On Render.com:**
   - New → Static Site
   - Connect GitHub
   - Auto-deploys

### Traditional Web Hosting (FTP/cPanel)

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Upload dist/ folder:**
   - Use FTP (FileZilla, WinSCP)
   - Or cPanel File Manager
   - Upload to: `public_html/` or `/www/`

3. **Configure for SPA routing:**
   
   **Apache (.htaccess):**
   ```
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

   **Nginx (nginx.conf):**
   ```
   location / {
     try_files $uri /index.html;
   }
   ```

---

## Environment Variables

### Development
```bash
# Create .env.development
VITE_API_URL=http://localhost:3000
```

### Production
```bash
# Create .env.production
VITE_API_URL=https://api.example.com
```

### Usage in Code
```jsx
const apiUrl = import.meta.env.VITE_API_URL
```

---

## Performance Optimization

### Lazy Loading Components

```jsx
import { lazy, Suspense } from 'react'

const HeavyComponent = lazy(() => import('./HeavyComponent'))

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### Image Optimization

```jsx
// Vite handles this automatically - just import
import img from '@/assets/image.jpg'

// Use with loading=lazy for images below fold
<img src={img} loading="lazy" alt="..." />
```

### Bundle Analysis

```bash
npm install -D vite-plugin-visualizer
```

Then in vite.config.js:
```js
import { visualizer } from 'vite-plugin-visualizer'

export default defineConfig({
  plugins: [react(), visualizer()],
})
```

---

## Debugging & Troubleshooting

### Common Issues

**Issue:** `npm run dev` fails  
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Issue:** Imports with @ path don't work  
**Solution:** Check `vite.config.js` has:
```js
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
  },
}
```

**Issue:** CSS not loading  
**Solution:** Ensure `src/main.jsx` imports styles:
```jsx
import './styles.css'
```

**Issue:** Images not showing  
**Solution:** Import, don't use string paths:
```jsx
// ✅ Correct
import img from '@/assets/image.jpg'
<img src={img} />

// ❌ Wrong
<img src="./assets/image.jpg" />
```

**Issue:** Asset 404 errors  
**Solution:** 
- Assets must be in `src/assets/`
- Import them in components
- Vite handles hashing automatically

**Issue:** Deploy shows blank page  
**Solution:**
- Check `dist/index.html` exists
- Ensure host configured for SPA routing
- Check console for JS errors
- Verify build completed successfully

---

## Testing

### Manual Testing Checklist

- [ ] Dev server starts (`npm run dev`)
- [ ] Hot reload works
- [ ] Build succeeds (`npm run build`)
- [ ] All images load
- [ ] All links work
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Animations smooth
- [ ] Forms work (if added)
- [ ] External APIs respond (if used)

### Automated Testing (Optional)

```bash
npm install -D vitest @testing-library/react
```

Then create tests:
```jsx
// src/__tests__/Home.test.jsx
import { render, screen } from '@testing-library/react'
import Home from '../pages/Home'

describe('Home', () => {
  it('renders', () => {
    render(<Home />)
    expect(screen.getByText(/Masti Pav Bhaji/i)).toBeInTheDocument()
  })
})
```

Run tests:
```bash
npm run test
```

---

## SEO

### Update Meta Tags

In `public/index.html`:
```html
<title>Masti Pav Bhaji — Mumbai-Style Pav Bhaji & Pulav</title>
<meta name="description" content="..." />
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="..." />
```

### Dynamic Meta Tags (Optional)

```bash
npm install react-helmet-async
```

```jsx
import { Helmet } from 'react-helmet-async'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Masti Pav Bhaji</title>
        <meta name="description" content="..." />
      </Helmet>
      {/* content */}
    </>
  )
}
```

---

## Monitoring & Analytics

### Add Google Analytics

In `public/index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Add Error Tracking

```bash
npm install @sentry/react
```

```jsx
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [],
})

export default Sentry.withProfiler(App)
```

---

## Next Steps

1. ✅ Review this guide
2. ✅ Run `npm install && npm run dev`
3. ✅ Test locally in browser
4. ✅ Run `npm run build`
5. ✅ Deploy to Netlify/Vercel/GitHub Pages
6. ✅ Test live deployment
7. ✅ Monitor for issues
8. ✅ Iterate and improve

---

## Resources

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

**Happy coding! 🚀**
