# Render Deployment Guide for Masti Pav Bhaji

## Architecture Overview

**Type**: Server-Side Rendering (SSR) Application  
**Framework**: TanStack Start + Vite + Nitro  
**Build Output**:
- `dist/client/` — Static assets (CSS, JS, images)
- `dist/server/server.js` — Node.js HTTP server

## What Was Wrong

1. **No render.yaml** — Render didn't know how to build/start the app
2. **No start script** — package.json lacked production entry point
3. **SSR server wasn't running** — Render would only serve static files, not handle SSR
4. **Result**: All routes returned "Not Found" because server-side rendering wasn't happening

## Build Process (Render will execute)

```bash
# Build command (configured in render.yaml)
npm install && npm run build

# This generates:
# ✓ dist/client/         - Client-side assets
# ✓ dist/server/         - Server directory  
# ✓ dist/server/server.js - Nitro HTTP server entry point
```

## Deployment Steps

### Step 1: Push to GitHub/Git
```bash
git add .
git commit -m "Add Render deployment configuration"
git push origin main  # or your branch
```

### Step 2: Create Render Service

1. Go to [render.com](https://render.com) and sign in
2. Click **New** → **Web Service**
3. Connect your GitHub repository
4. Select the repository and branch
5. Configure:
   - **Name**: `masti-pav-bhaji` (or your preferred name)
   - **Environment**: Node
   - **Region**: Choose closest to your location
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid if you prefer guaranteed uptime)

### Step 3: Environment Variables
Render will auto-detect and set:
- `NODE_ENV=production`
- `PORT=3000`

### Step 4: Deploy
- Click **Create Web Service**
- Render will automatically build and deploy
- Monitor the deployment logs
- Service will be live at `your-service.onrender.com`

## Server-Side Rendering Flow

```
Client Request
    ↓
[Render Node.js Server running dist/server/server.js]
    ↓
Processes request through Nitro handler
    ↓
TanStack Router matches route (/)
    ↓
React renders page server-side
    ↓
HTML with assets returned to client
    ↓
Browser receives full rendered HTML
    ↓
React hydrates for interactivity
```

## Routing & Asset Serving

- **All requests** → SSR server handles them
- **Static assets** → Automatically served from `dist/client/`
- **Dynamic routes** → Server-rendered in real-time
- **Current routes**: `/` (index.tsx)

### Adding New Routes

To add new pages:
```
src/routes/
├── __root.tsx           (layout)
├── index.tsx            (home /)
├── menu.tsx             (new /menu page)
└── contact.tsx          (new /contact page)
```

After adding routes:
```bash
npm run build  # Regenerates routeTree.gen.ts
npm start      # Test locally
# Push to Git → Render auto-deploys
```

## Troubleshooting

### Issue: Still showing "Not Found"

1. **Check Render logs**:
   - Go to your service on Render
   - Click **Logs** tab
   - Look for `Server is running on port 3000`

2. **Verify build succeeded**:
   - Check build logs for `dist/server/server.js` and `dist/client/`
   - No error messages should appear

3. **Test the server locally**:
   ```bash
   npm run build
   npm start
   # Visit http://localhost:3000
   ```

### Issue: Assets not loading (blank page)

- Ensure `vite.config.ts` has correct config (already correct)
- Check browser DevTools Console for errors
- Verify `dist/client/` was generated

### Issue: Port conflicts

- Render automatically assigns PORT env variable
- Server.js should read: `const port = process.env.PORT || 3000`
- Nitro handles this automatically

## Final Verification Checklist

- [ ] `package.json` has `"start": "node dist/server/server.js"`
- [ ] `render.yaml` exists in root directory
- [ ] Build command: `npm install && npm run build`
- [ ] Start command: `npm start`
- [ ] Local build works: `npm run build && npm start`
- [ ] Service builds successfully on Render (check logs)
- [ ] Visit your Render URL and see the homepage
- [ ] All navigation links work
- [ ] Images load correctly
- [ ] No console errors in browser DevTools

## Performance Tips

1. **Enable Caching**: Render caches builds by default
2. **Monitor Logs**: Use Render's real-time log viewer
3. **Scaling**: For higher traffic, upgrade from Free plan
4. **Environment**: Use `NODE_ENV=production` for optimal builds

## Next Steps

After successful deployment:

1. Add custom domain (if you have one)
2. Enable auto-deploy for automatic updates
3. Monitor performance in Render dashboard
4. Set up error logging service (optional)
5. Create more routes as needed

## Files Changed

- ✅ `package.json` — Added `start` script
- ✅ `render.yaml` — New deployment configuration
- ✅ `vite.config.ts` — No changes needed (already correct)

---

**Questions?** Check [Render Documentation](https://render.com/docs) or [TanStack Start Docs](https://tanstack.com/start)
