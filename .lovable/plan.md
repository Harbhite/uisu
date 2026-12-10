# Quizlets, scholarships, and page SEO

## What will change
- Improve the Quizlets page’s search title and description, add share actions, and make the highest-attempt quizzes easy to find. Prepare the GST111 quiz’s WhatsApp share link without posting to external accounts.
- Replace expired Scholarship Finder entries with verified current opportunities and direct application pages.
- Add administrator-only editing for each registered page’s title, description, and social preview image, saved for both page visitors and search/social crawlers.

## Technical details
- Add a safe, defaulted JSON field to the existing site SEO settings; keep current administrator-only write permissions.
- Apply saved page overrides through the shared browser and prerender metadata rules.
- Add focused tests for quiz attempt ordering and SEO override behavior, then verify the rendered page and current scholarship data.

## Assumptions
- “Share on campus socials” means ready-to-use share links inside UISU SPACE; no social accounts are connected for posting directly.
- Show only opportunities with current application windows and official application links; mark expired listings inactive rather than deleting them.