# Games Enhanced

[Browse the directory](https://kadece.github.io/games-enhanced/) · [Polski](https://kadece.github.io/games-enhanced/?lang=pl)

A static directory of community projects for classic games. Open index.html locally to preview it. No build step or dependencies.

## Add a project

GitHub Pages publishes the root of the **gh-pages** branch. For a direct update, edit [games.js on gh-pages](https://github.com/kadece/games-enhanced/edit/gh-pages/games.js). For changes made on main, merge main into gh-pages to publish.

Copy an object in games.js and edit its fields. Separate objects with commas. Cards are sorted alphabetically by project name, so new entries can go anywhere in the array. Filters and counts update automatically.

- Set name, original title, year of the earliest original, genre, platforms, project URL and English description (en).
- Add pl for a Polish description and plUrl for a Polish project page. Both fall back to English.
- Use alias for alternative search titles and discussion for an optional community link.
- Pick an existing art filename without its extension or omit art for the controller icon. The optional color sets the background.
- New genres work automatically. Add a Polish label to genres in catalog.js when introducing one.
- Link to project maintainers. Do not upload commercial game data.

Preview both languages and test filters before publishing. The site uses the repository root.
