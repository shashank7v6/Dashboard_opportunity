# Opportunity Dashboard

A React dashboard to browse, search, filter and save opportunities.

**Data notice:** `public/opportunities.csv` holds six made-up sample rows. The supplied `opportunities.csv` and `starter-brief.txt` were not available when this was built.

## Setup
Needs Node 18 or newer.

    npm install
    npm run dev                      # open the address it prints

## Tests
    npx playwright install chromium  # first time only
    npm run build
    npm run preview                  # keep running
    npm test                         # in a second terminal; rewrites docs/test-results.csv and screenshots

## Using your own CSV
Replace `public/opportunities.csv`. Expected headers: `id,title,organisation,type,location,deadline,description`. `id` must be unique. If your headers differ, rename them or update the components. The tests assume the sample rows, so update their expected values too.

## Component tree
    App                  state: items, status, filters, selectedId, message; saved (useSaved)
    ├── Filters
    ├── OpportunityCard  (one per visible item, key = item.id)
    │   └── SaveButton
    └── Detail           (only when an item is selected)
        └── SaveButton

## Props and state, using SaveButton
`SaveButton` receives `title`, `saved` and `onSave` as **props** and keeps no state. `App` owns the saved IDs, because the card, the detail view and the "Saved only" filter must all agree. Clicking calls `onSave`, `App` updates the list, and React passes the new `saved` value back down.

## State choices
- The visible list is calculated from `items`, `filters` and `saved` on each render, so it cannot drift out of sync.
- Only saved IDs persist (localStorage). Filters reset on reload.
- `selectedId` stores an ID, not a copy of the item.

## Trade-off
No router or state library. With six items and one screen, they add setup without helping. The cost: a detail view has no shareable URL and the browser Back button does not close it.
