# Component notes
- **App**: loads the CSV, owns shared state, filters the list.
- **Filters**: labelled controls; reports changes upward.
- **OpportunityCard**: `li > article` with a heading and two real buttons; reused for every item; keyed by `item.id`.
- **Detail**: `aside` with a description list. Focus moves to its heading on open; Escape (focus inside) or Close returns focus to the card, or to Search if the card is gone.
- **SaveButton**: shared by card and detail so wording and behaviour match.
