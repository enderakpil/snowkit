# Snowkit Docs Editor Guide

This project is easy to edit once you know where things live.

## Edit existing pages

- Open the `.mdx` file in `docs/`.
- Change the text, headings, or links.
- Save the file and refresh the site.

## Add a new page

- Create a new `.mdx` file inside `docs/`.
- Add the page content.
- Add the new file name to `sidebars.js` if you want it to appear in the left sidebar.

## Remove a page

- Delete the `.mdx` file from `docs/`.
- Remove its entry from `sidebars.js`.

## Change the homepage

- Edit `src/pages/index.js`.

## Change the layout or navigation

- Edit `src/theme/Layout/index.js` for the main shell.
- Edit files in `src/components/layout/` for the navbar, sidebar, and footer.

## Useful rule of thumb

- `docs/` = page content
- `sidebars.js` = left navigation
- `src/pages/` = special site pages like the homepage
- `src/theme/Layout/` and `src/components/layout/` = shared site design
