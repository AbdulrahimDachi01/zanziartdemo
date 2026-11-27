# Ozeum: React and TypeScript frontend

A responsive React and TypeScript adaptation of the Ozeum art and history museum design.

## Run it

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # type-check and production build
npm run preview   # preview the production build
```

## Structure

```
src/
  App.tsx                  page composition
  main.tsx                 entry point
  styles.css               tokens, layout, components, breakpoints
  types.ts                 shared types
  data.ts                  navigation, slides, departments, artworks, footer
  components/
    Header.tsx             utility bar, main nav, accessible mobile menu
    Hero.tsx               full-bleed exhibition carousel
    Departments.tsx        three-column collections with artist lists
    Welcome.tsx            split text and image section
    Collection.tsx         artwork grid with load more
    Footer.tsx             footer links and address
    Art.tsx                image or tonal placeholder
    Icons.tsx              arrow icon
```

## Adding real artwork photography

Artwork images are placeholders until you add photography. To use an image, set `src` on a `Media` object in `src/data.ts`:

```ts
media: { tone: ['#3b3327', '#8c7a5b'], src: '/images/titian-venice.jpg' }
```

Put images in `public/images/`. Use only images you have rights to. The original design's artworks are not included here.

## Responsive breakpoints

| Width | Layout |
| --- | --- |
| above 1180px | Full desktop nav, three department columns, four-column collection |
| 1024px and below | Nav collapses into a menu button, collection becomes three columns |
| 900px and below | Departments stack, footer becomes two columns |
| 760px and below | Two-column collection, utility address hidden |
| 480px and below | Single-column collection and footer, smaller type |

Motion is reduced for users who prefer reduced motion.
