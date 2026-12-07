# Accessibility review
Checked by automated browser tests (Chromium): Tab reaches all 12 card buttons (T10); Enter opens detail and Escape returns focus (T09); focus returns on phone width (T15); no horizontal overflow at 320 and 390px (T11, T12).

In the code: visible labels on all controls, buttons with item-specific names, status regions for count and save messages, visible focus outline, controls about 44px high.

**Not yet checked:** screen reader, a physical phone, Safari or Firefox, 200% zoom, a measured contrast audit.

Known limits: Escape works only while focus is inside the detail; browser Back does not close it.
