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
  2. Point www.bespokecontractingllc.com at that host.
  The sitemap, robots.txt and page links already use www.bespokecontractingllc.com.

HOW TO EDIT AND REBUILD (needs Node.js, no other installs)

  node site-src/build.js        rebuilds site/ from data.js
  node site-src/check.js        checks every page and link
  node site-src/serve.js 5173   previews at http://localhost:5173

THINGS THAT ARE NOT FINISHED - READ BEFORE LAUNCH

  1. The three forms open the visitor's own email app with the request filled
     in, addressed to tyler@bespokecontractingllc.com. The visitor presses Send.
     This works on any web host. A visitor with no email app is told to call,
     text or email instead.

  2. The front porch project does not show a city. To add one, fill in its
     location in site-src/data.js and rebuild.

  3. The site expects to live at www.bespokecontractingllc.com. If you add
     Google Analytics, add a paragraph about it to the privacy page.

  4. Google Analytics and Search Console are not set up.

  5. The photos on the deck add-on cards are royalty-free stock placeholders,
     to be replaced with real project photos when available.

  6. The home page top section in this package shows the full staircase photo.
     The online preview shows an earlier, cropped version of that section.
     Everything else matches the preview.
