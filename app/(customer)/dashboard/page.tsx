// The old, separate Dashboard homepage UI has been removed. `/dashboard` now
// renders the exact same Home component as `/` — no duplicate homepage,
// just the one used throughout the app (Header, Hero, Browse & Filter
// Products, Categories, Most Popular, Trending, Footer all come from the
// same `Home` render tree).
export { default } from '../page';
export const dynamic = 'force-dynamic';
