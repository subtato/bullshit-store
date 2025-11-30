# Cloudflare Pages Deployment Guide

## Quick Deploy (Git Integration - Recommended)

1. **Push to Git Repository**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Cloudflare Pages**
   - Visit [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Go to **Pages** → **Create a project**
   - Select **Connect to Git**
   - Choose your repository (GitHub/GitLab/Bitbucket)
   - Authorize Cloudflare to access your repository

3. **Configure Build Settings**
   - **Framework preset**: None (or Vite if available)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (leave empty)
   - **Node version**: `20` (or select from dropdown)

4. **Deploy**
   - Click **Save and Deploy**
   - Cloudflare will build and deploy your site
   - You'll get a URL like: `https://your-project.pages.dev`

5. **Custom Domain (Optional)**
   - Go to your project settings
   - Click **Custom domains**
   - Add your domain and follow DNS setup instructions

## Manual Deploy (Wrangler CLI)

1. **Install Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **Login**
   ```bash
   wrangler login
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```
   Or manually:
   ```bash
   npm run build
   wrangler pages deploy dist --project-name=bullshit-store
   ```

## Build Verification

Before deploying, verify the build works locally:
```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to preview the production build.

## Environment Variables

If you need environment variables:
1. Go to your Cloudflare Pages project
2. Navigate to **Settings** → **Environment variables**
3. Add your variables for Production, Preview, or both

## Continuous Deployment

Once connected via Git:
- Every push to `main` triggers a production deployment
- Pull requests get preview deployments automatically
- You can configure branch deployments in project settings

## Troubleshooting

### Build Fails
- Check Node version (should be 18 or 20)
- Verify all dependencies are in `package.json`
- Check build logs in Cloudflare dashboard

### 404 Errors on Routes
- Ensure `_redirects` file exists in `public/` folder
- Verify it's copied to `dist/` after build
- Check Cloudflare Pages routing settings

### Assets Not Loading
- Verify build output directory is `dist`
- Check that assets are in `dist/assets/`
- Ensure base path is correct in `vite.config.ts`

