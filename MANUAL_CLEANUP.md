# MANUAL CLEANUP INSTRUCTIONS

**IMPORTANT:** After this migration, you MUST manually delete the old TanStack Start files.

## Files to DELETE

### Core TanStack/SSR Files

Delete these files from your repository:

```bash
# Navigate to project root
cd /path/to/masti-pav-bhaji

# Delete SSR server files
rm src/server.ts
rm src/start.ts
rm src/router.tsx
rm src/routeTree.gen.ts

# Delete old routes directory (entire folder)
rm -rf src/routes

# Delete SSR-specific library files
rm src/lib/error-capture.ts
rm src/lib/error-page.ts
rm src/lib/lovable-error-reporting.ts

# Delete old TypeScript Vite config (replaced with vite.config.js)
rm vite.config.ts

# Delete old deployment configs
rm render.yaml
rm RENDER_DEPLOYMENT.md
rm DEPLOYMENT_ANALYSIS.md
```

### Optional Cleanup (For Pure JavaScript Project)

If you want to use pure JavaScript (no TypeScript):

```bash
# Remove TypeScript config
rm tsconfig.json

# You can keep @types packages in devDependencies for better IDE support
# Or remove them if not using TypeScript
```

### Cache/Build Folders

Delete these after migration:

```bash
# Remove build artifacts
rm -rf dist
rm -rf .vinxi
rm -rf .tanstack
rm -rf .lovable
rm -rf .nitro
```

### Lock Files (Optional - Fresh Install)

For a completely fresh start:

```bash
# Remove lock files
rm package-lock.json

# Fresh install
npm install
```

---

## Alternative: Using VS Code

If you prefer using VS Code instead of terminal:

1. **Open Explorer** (Ctrl+Shift+E)
2. **Find each file listed above**
3. **Right-click** → Delete
4. **Confirm deletion**

---

## Alternative: Using GUI File Manager

1. **Open File Manager**
2. **Navigate to project folder**
3. **Find each file/folder listed above**
4. **Delete manually**

---

## After Deletion

### 1. Verify Structure

```bash
# List main source files
ls -la src/

# Should show:
# - App.jsx
# - main.jsx
# - styles.css
# - pages/
# - components/
# - hooks/
# - lib/
# - assets/
```

### 2. Fresh Install

```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### 3. Verify Build

```bash
# Test dev server
npm run dev

# Should output:
# ➜  Local:   http://localhost:5173/

# Test production build
npm run build

# Should create dist/ folder
```

### 4. Commit Changes

```bash
# Stage all changes
git add .

# Commit with message
git commit -m "Migrate from TanStack Start to React SPA

- Remove TanStack Start dependencies
- Remove SSR server configuration
- Convert to client-side React SPA
- Simplify build and deployment
- Preserve all UI and functionality"

# Push to GitHub
git push origin main
```

---

## Verification Checklist

After deletion and reinstall:

- [ ] `npm install` completes without errors
- [ ] `npm run dev` starts successfully
- [ ] Browser shows homepage at localhost:5173
- [ ] All images load correctly
- [ ] Hamburger menu works on mobile
- [ ] No console errors (F12 → Console)
- [ ] `npm run build` completes successfully
- [ ] `dist/` folder created
- [ ] `npm run preview` shows production build works
- [ ] `src/server.ts` - DELETED ✓
- [ ] `vite.config.ts` - DELETED ✓
- [ ] `render.yaml` - DELETED ✓
- [ ] `src/routes/` - DELETED ✓

---

## Files That Should REMAIN

These files are needed for SPA to work:

```
✅ src/App.jsx              - Root component
✅ src/main.jsx             - Entry point
✅ src/pages/Home.jsx       - Home page
✅ src/components/ui/       - UI library
✅ src/hooks/               - Custom hooks
✅ src/lib/                 - Utilities
✅ src/assets/              - Images
✅ src/styles.css           - Global styles
✅ public/index.html        - HTML template
✅ vite.config.js           - NEW Vite config
✅ package.json             - UPDATED
✅ eslint.config.js         - Linting
✅ .prettierrc               - Code formatting
✅ README.md                - Documentation
✅ MIGRATION_GUIDE.md       - This guide
✅ MIGRATION_REPORT.md      - Full report
✅ REACT_SPA_SETUP.md       - Setup guide
```

---

## Common Issues After Cleanup

### "Cannot find module 'vite.config.ts'"
**Solution:** Make sure you deleted `vite.config.ts` and kept `vite.config.js`

### "npm run dev" says port already in use
**Solution:**
```bash
# Kill process using port 5173
# macOS/Linux:
lsof -ti:5173 | xargs kill -9

# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Import errors after deletion
**Solution:** 
```bash
# Clear cache and reinstall
rm -rf node_modules .vite dist
npm install
npm run dev
```

### Git shows deleted files not staged
**Solution:**
```bash
# Stage all deleted files
git add -A

# Or manually stage each:
git rm src/server.ts
git rm src/start.ts
# etc...
```

---

## Git Undo (If Needed)

If you accidentally delete something important:

```bash
# Undo last commit (keeps files)
git reset --soft HEAD~1

# Restore deleted files
git restore src/server.ts

# Or restore from specific commit
git show <commit>:src/server.ts > src/server.ts
```

---

## Need Help?

If you encounter issues:

1. **Check the MIGRATION_REPORT.md** for detailed information
2. **Check the REACT_SPA_SETUP.md** for usage guide
3. **Check package.json** to ensure it's correctly updated
4. **Run `npm install` again** if dependencies seem broken
5. **Clear cache** with `rm -rf node_modules dist .vite && npm install`

---

## Summary

| Task | Status |
|------|--------|
| Created new files | ✅ DONE |
| Updated package.json | ✅ DONE |
| Created vite.config.js | ✅ DONE |
| Converted pages | ✅ DONE |
| Documentation created | ✅ DONE |
| **NOW: Delete old files** | ⏳ MANUAL |
| Fresh npm install | ⏳ MANUAL |
| Verify build/dev | ⏳ MANUAL |
| Git commit & push | ⏳ MANUAL |
| Deploy | ⏳ MANUAL |

---

**After completing the manual deletion steps above, your project will be a fully functional React SPA! 🎉**

