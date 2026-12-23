BESPOKE CONTRACTING WEBSITE - HANDOFF FILES
Packaged 2026-12-23

WHAT IS IN THIS FOLDER

  site/       The finished website: 30 pages, images, styles. Plain HTML and CSS.
              Any web host can serve this folder as-is (Netlify, Cloudflare Pages,
              GitHub Pages, Squarespace developer hosting, a regular web server).

  site-src/   The source that generates site/. All page text lives in data.js.
              Only needed if someone wants to edit the content and rebuild.

HOW TO PUT IT ONLINE

  1. Upload the contents of site/ to a web host.
  2. Point bespokecontractingllc.com at that host.
  The sitemap, robots.txt and page links already use bespokecontractingllc.com.

HOW TO EDIT AND REBUILD (needs Node.js, no other installs)

  node site-src/build.js        rebuilds site/ from data.js
  node site-src/check.js        checks every page and link
  node site-src/serve.js 5173   previews at http://localhost:5173

THINGS THAT ARE NOT FINISHED - READ BEFORE LAUNCH

  1. The three forms are set up for Netlify but are not switched on. After the
     first upload, turn on "Enable form detection" in the Netlify project's
     Forms page, upload the site again, and add an email notification. Send a
     test from each form. On any other host the forms will not send until
     someone connects them to a form service.

  2. The front porch project shows "[CONFIRM city]" in 4 places (home page,
     projects page, and the porch project page). Replace with the real city.

  3. The privacy page says the site runs on Netlify. Change that if you use a
     different host. If you add Google Analytics, add a paragraph about it.

  4. Google Analytics and Search Console are not set up.

  5. The photos on the deck add-on cards are royalty-free stock placeholders,
     to be replaced with real project photos when available.

  6. The home page top section in this package shows the full staircase photo.
     The online preview shows an earlier, cropped version of that section.
     Everything else matches the preview.
