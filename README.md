# Munucrafts Portfolio

A static site with no build step. Open `index.html` locally or host the folder on GitHub Pages.

## Structure

```
site/
├── index.html              Page shell: header, tab bar, page area, all stylesheet and script tags
├── images/                 Logo and project images (add this folder yourself)
├── css/
│   ├── styles.css          Shared only: theme colors, header, tab bar, buttons, modal, footer
│   ├── software.css        Look of the Software tab
│   ├── blog.css            Look of the Blogs tab
│   ├── resume.css          Look of the Resume tab
│   └── contact.css         Look of the Contact tab
└── js/
    ├── app.js              Core: tab switching, entry count, image modal, email
    ├── background.js       Rotating wireframe shapes in the background
    ├── tabs/               Layout of each tab (what HTML it builds)
    │   ├── software.js
    │   ├── blog.js
    │   ├── resume.js       Also holds the Google Drive id of your resume
    │   └── contact.js
    └── data/               Content of each tab
        ├── software-list.js
        └── blog-list.js
```

Every tab has three parts, each in its own file:

| Part | File | Example |
|---|---|---|
| Content | `js/data/<tab>-list.js` | `software-list.js` |
| Layout | `js/tabs/<tab>.js` | `software.js` |
| Colors and styling | `css/<tab>.css` | `software.css` |

## Common edits

- **Add a software entry:** copy an object in `js/data/software-list.js`.
- **Add a blog post:** copy an object in `js/data/blog-list.js`. `cover` is optional. Set `url` to link out, or leave it empty to open the post in the modal.
- **Change the site-wide theme:** edit `:root` at the top of `css/styles.css`.
- **Change one tab's look:** edit that tab's file in `css/`.
- **Change the header (bio, social links):** edit `index.html`.

## Adding a new tab

Example: a "Shaders" tab.

1. **Content:** create `js/data/shader-list.js`.

   ```js
   const SHADER_LIST = [
     { title: 'Ocean', thumb: 'images/shaders/ocean.png', url: 'https://www.shadertoy.com/...' }
   ];
   ```

2. **Layout:** create `js/tabs/shader.js`. Start every class name with `shader-` so it can't clash with other tabs.

   ```js
   App.registerTab({
     id: 'shader',        // unique name for the tab
     label: 'Shaders',    // text in the tab bar
     render(page) {
       App.setCount(SHADER_LIST.length);
       page.innerHTML = `
         <div class="shader-grid">
           ${SHADER_LIST.map(s => `
             <a class="shader-tile" href="${s.url}" target="_blank">
               <img src="${s.thumb}" alt=""><span>${s.title}</span>
             </a>`).join('')}
         </div>`;
     }
   });
   ```

3. **Styling:** create `css/shader.css`.

   ```css
   .shader-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
   .shader-tile img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
   ```

4. **Link all three in `index.html`.** Put the stylesheet with the other tab stylesheets. Put the scripts before the `App.start(...)` line, with the list file first.

   ```html
   <link rel="stylesheet" href="css/shader.css" />

   <script src="js/data/shader-list.js"></script>
   <script src="js/tabs/shader.js"></script>
   ```

Tabs appear in the bar in the same order as their script tags. A tab without a list (like Contact) skips step 1.

To hide a tab without deleting anything, add `enabled: false` to its `App.registerTab({...})`. Set it to `true` to show the tab again. The Blogs tab is hidden this way, with its placeholder data kept in `blog-list.js`.

## Light and dark theme

The toggle on the right of the tab bar switches themes and remembers the choice in the visitor’s browser. Light colours are in `:root` at the top of `css/styles.css`; dark colours are in `:root[data-theme="dark"]` just below. A tab’s own CSS file can add dark overrides the same way (see `blog.css`).

## Updating files

Every CSS/JS link in `index.html` ends in `?v=5`. After changing any of those files, raise the number so browsers load the new version instead of a cached one.

## Helpers in `app.js`

- `App.setCount(n)` shows "0n Entries" next to the tabs. Tabs that don't call it have no count.
- `App.tagHTML(color, text)` builds a colored tag like the ones on the Software cards.
- `App.openModal(data)` opens the image modal. It reads `images`, `icon`, `title`, `subtitle`, `tag`, `color`, `desc`, `features`, `chips`, `link`, `linkIcon` and `linkLabel`.
- `App.EMAIL` holds your email address. To change it, edit the top of `app.js`.
- `.btn`, `.btn-primary`, `.chip` and `.card-tag` are shared classes in `styles.css` that any tab can use.
