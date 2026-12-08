# Select All Checkbox UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 11.47-second video.

## UI from the video
- Heading: SELECT ALL CHECKBOX UI UPGRADE
- Basic Checkbox UI and Premium Checkbox UI side-by-side
- Select All master checkbox
- Six items: Design System, UI Components, Documentation, Code Examples, Assets, Resources
- Premium selected count (e.g. 3 of 6 selected)
- Premium indeterminate state when some but not all options are selected
- Blue checked state and pale-blue selected-row highlight
- Follow for More UI Inspiration footer

## Functionality
Each card has independent selection state. Select All toggles all six options. Individual selections update the master checkbox; it becomes indeterminate for partial selection. Premium card count updates live.

## Run
Open `index.html`, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000

## Source extraction note
The visible JavaScript selected-count / indeterminate logic, custom-box CSS and checked-box keyframe concepts are transcribed from the video. The video’s HTML code panel shows a partial dropdown snippet (Select Country / Select State / Select City) that does not match the checkbox demo; the runnable UI is reconstructed from the visible checkbox design and behavior. Tiny or obscured original code values cannot be recovered exactly.
