# J&T Auto Service of BG

Marketing website for J&T Auto Service of BG in Bowling Green, Ohio.

## Deploying

Edit the files in `public/` directly. Netlify project `jtautobg` publishes
that directory as a static site at https://jtautobg.com/ with no build step.
The root `netlify.toml` sets the publish directory and response headers.
Keep the optimized WebP images and the original image URLs.

Pushing to `main` can publish to production. Start changes from the latest
`main`, compare it to the active Netlify release, and review on a separate
preview before an approved live release. Keep production crawling enabled.

The 15 public pages load `studio-analytics.js` once. Google Analytics and
Clarity require visitor consent on the production domain. The 404 page
stays untracked. Preserve the privacy controls when editing page templates.

## Quality checks

```powershell
python qa-prelaunch.py
python qa-navigation.py
python qa-title-system.py
```

## Notes

- Calls are the primary conversion path. There is no online service-request form.
- `public/assets/image-audit/` contains the approved concept imagery used by the site.
- Historical ZIP exports and archived snapshots stay out of this repository.
