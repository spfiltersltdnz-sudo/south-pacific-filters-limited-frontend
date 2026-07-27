# Build Verification Steps

Before deploying to Vercel, verify your build works locally:

## 1. Clean Build
```bash
# Remove old build artifacts
rm -rf dist node_modules/.vite

# Rebuild
npm run build
```

## 2. Preview Production Build
```bash
npm run preview
```

This starts a local server serving the production build. Test:
- Homepage loads
- Navigation works
- All images load
- Product pages work
- Contact form validation works (submission will fail without backend)

## 3. Check Build Output
```bash
# Windows
dir dist
dir dist\assets

# Should see:
# - index.html
# - assets/ folder with JS/CSS files
# - Other static assets
```

## 4. Verify Environment Variables
```bash
# Check if VITE_API_BASE_URL is being used
# Windows (PowerShell)
Get-Content dist/assets/*.js | Select-String -Pattern "south-pacific-filters"

# Should find your API URL in the bundled JS
```

## 5. Deploy to Vercel
If all tests pass locally:

```bash
git add .
git commit -m "fix: Update Vercel config and improve build"
git push
```

Vercel will auto-deploy from your connected repository.

## Expected Results

### Local Preview (npm run preview)
- ✅ All routes work
- ✅ Assets load with correct MIME types
- ✅ No console errors about module loading
- ✅ Contact form shows validation (backend connection may fail - that's OK locally)

### After Vercel Deployment
- ✅ All routes work
- ✅ Assets load correctly
- ✅ Contact form successfully submits to backend
- ✅ No CORS errors

## Troubleshooting Build Issues

### Issue: "Cannot find module"
```bash
npm install
npm run build
```

### Issue: TypeScript errors
```bash
npm run build -- --mode production
# Check the specific errors and fix them
```

### Issue: Build succeeds but preview fails
- Check console for errors
- Verify all imports use correct paths
- Ensure all assets exist in the correct locations
