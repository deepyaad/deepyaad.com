# Deepyaad Campaign Site

This is the campaign website for Deepyaad, deployed on Netlify.

## Structure

- `/campaign/` - Main campaign page matching the Zohran for NYC platform design
- Root redirects to `/campaign/` automatically

## Deployment

This site is configured for Netlify deployment. Simply connect your GitHub repository to Netlify and it will automatically deploy.

The site includes:
- `_redirects` file for Netlify redirects
- `netlify.toml` for additional configuration
- Responsive design matching the reference site

## Local Development

You can serve this locally using any static file server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000/campaign/` to view the site.


