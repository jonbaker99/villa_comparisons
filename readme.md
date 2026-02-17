# Villa Comparison Website

> **Documentation Note**: This readme provides starter context and fundamental principles. [latest_iteration.md](latest_iteration.md) contains detailed design decisions, what we tried/rejected, and technical notes. **Both files should be kept up to date** when making changes to the project.

## Project Goal
Build a villa comparison tool for a May 2025 family beach holiday. The site helps a multi-generational family (10 people) quickly scan ~15 villas across 8 Mediterranean locations and make a decision within 1-2 weeks.

## The Problem
- **Audience**: Non-technical, multi-generational family (10 people)
- **Timeline**: Decision needed within 1-2 weeks
- **Viewing context**: Most viewing will be on mobile phones (landscape and portrait)
- **Decision style**: Multiple decision-makers with different priorities need to rule out obvious nos, then compare finalists
- **Cognitive load**: Need to scan ~15 villas quickly - every decorative element or interaction adds friction

## Core Principles
1. **Reduce cognitive load** - Remove decorative elements, minimize interactions, show all content upfront
2. **Lead with visuals** - Photos trigger faster gut reactions than scores or text
3. **Unified visual language** - One text color (except links), consistent spacing, no competing colors
4. **Mobile-first** - Optimize for phone viewing (portrait and landscape)
5. **Photo-first** - The villa photo is the primary decision trigger
6. **Group related information** - Tight spacing within groups, clear separation between groups

## Information Architecture

### What Goes in a Villa Card
All content is always visible (no expand/collapse). Content is organized into three visual groups:

**Group 1: Identity** (tight spacing within)
- Hero photo (3:2 aspect ratio, largest element)
- Villa name
- Location (with clickable tooltip for detailed area scores)
- Price (total for week including flights)

**Group 2: Description** (tight spacing within)
- One-line hook/description (telegraphic style)
- Amenities (comma-separated: "Pool, Garden, BBQ")

**Group 3: Action**
- Booking links (1-3 URLs, inline with pipes: "Airbnb | Owner site | Photos")

### Location Information
Each villa belongs to a location/area. Location scores are available:
- Overall location score (out of 5)
- Category breakdown: Beach quality, Sea conditions, Weather, Crowdedness, Character, Amenities, Local attractions

## Constraints
- Pure HTML/CSS/JavaScript (no build tools or frameworks needed)
- Should work well on mobile browsers
- Low-bandwidth friendly (images will be optimized separately)

## Success Criteria
- Family can scan all options in under 5 minutes
- Easy to rule out obvious nos quickly
- Easy to compare finalists side-by-side
- Works smoothly on phones (most viewing will be mobile)

---

## Implementation

### Current Architecture
The site is built as a data-driven static website that fetches villa data directly from Google Sheets:

```
/
├── index.html           # Minimal HTML structure
├── css/styles.css       # All styling with variables at top
├── js/
│   ├── trips-config.js  # Multi-trip configuration (Google Sheets URLs and titles)
│   └── app.js           # Data loading, Google Sheets parsing, and rendering
├── data/
│   └── archive/         # Old static data files (no longer used)
└── tools/
    └── spreadsheet-converter.html  # Backup tool for testing/offline use
```

**Data Flow:**
1. Google Sheets (published to web) → Contains all villa data (text, images, links, location info)
2. Website fetches TSV export directly from Google Sheets on page load
3. [js/app.js](js/app.js) parses and renders the data
4. Updates to Google Sheet appear immediately on page refresh
5. No static data files needed - everything comes from Google Sheets

### Design Aesthetic: Clean Mediterranean
- Warm cream background (#FAF7F4)
- Unified warm charcoal text color for all content except links
- Aegean blue (#5B8A9A) for booking links
- Playfair Display for villa names (elegant serif)
- Source Sans 3 for body text (warm sans-serif)
- Minimal effects: subtle card shadows with hover lift
- No decorative elements (no gradients, zoom effects, or quote marks)

### How to Update Content

**Updating Villa Data (Automated - No Manual Steps!):**
1. Open your Google Sheet with villa data
2. Edit villa information directly in the sheet
3. Save the sheet (Ctrl+S or Cmd+S)
4. Refresh the website - changes appear immediately!

That's it! No copying, pasting, or file editing needed. The website fetches data directly from Google Sheets.

**Google Sheets Setup:**
1. Go to **File → Share → Publish to web** in your Google Sheet
2. Choose "Entire Document" and click **Publish**
3. Copy the sheet URL and add it to [js/trips-config.js](js/trips-config.js) (see "Managing Multiple Trips" below)

**Google Sheets Column Structure:**

| Column | Required? | Description | Example |
|--------|-----------|-------------|---------|
| `name` | ✓ Yes | Villa name | "Villa Bini Mapa" |
| `location` | ✓ Yes | Location | "Binibeca, Menorca" |
| `hook` | ✓ Yes | One-line description | "Walk to sandy beach & restaurants" |
| `villa_location` | Optional | Detailed location info | "Walking distance to beach" |
| `area_rating` | Optional | Star rating for area (1-5) | "5" |
| `area summary` | Optional | Area description for tooltip | "Binibeca is a whitewashed coastal village..." |
| `price` | ✓ Yes | Price (per family) | "£3,300 per family inc flights" |
| `villa_price` | Optional | Alternative price (per villa) | "£3,800 per villa inc flights" |
| `photo` | ✓ Yes | Image URL or path | "https://..." or "img/villa.jpg" |
| `amenities` | ✓ Yes | Comma-separated | "Pool, Garden, BBQ" |
| `link_1_label` | Optional | First booking link label | "Website" |
| `link_1_url` | Optional | First booking link URL | "https://..." |
| `link_2_label` | Optional | Second booking link label | "Airbnb" |
| `link_2_url` | Optional | Second booking link URL | "https://..." |
| `link_3_label` | Optional | Third booking link label | "VRBO" |
| `link_3_url` | Optional | Third booking link URL | "https://..." |
| `excluded` | Optional | Set to "TRUE" to hide villa | "TRUE" |

Add more link columns as needed (link_4, link_5, etc.). Leave empty if not needed.

**Backup Tool:**
[tools/spreadsheet-converter.html](tools/spreadsheet-converter.html) can still be used to:
- Generate JSON backups of your data
- Test data parsing before publishing
- Work offline with villa data

**Change colors or fonts:**
1. Open [css/styles.css](css/styles.css)
2. Edit the `:root` section at the top
3. Change CSS variables (colors, fonts, spacing)
4. Save and refresh browser

**Why this approach:**
- Completely automated - edit Google Sheet and see changes immediately
- No manual copy/paste/save workflow
- Familiar Google Sheets interface for data editing
- Can be shared via URL (GitHub Pages)
- No frameworks or build tools needed
- Converter tool available as backup for offline work

### Managing Multiple Trips

The site supports multiple trip configurations, making it reusable for different trips without duplicating code.

**How it works:**
- All trip configurations are defined in [js/trips-config.js](js/trips-config.js)
- Each trip has a friendly name (e.g., `may2026`, `greece2026`)
- Access different trips via URL parameter: `?trip=may2026`
- No URL parameter = uses the default trip

**Adding a new trip:**

1. Open [js/trips-config.js](js/trips-config.js) in your editor
2. Add a new trip to the `trips` object:
   ```javascript
   'greece2026': {
     title: 'Greece August 2026',
     googleSheetsUrl: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE'
   }
   ```
3. Save the file
4. Access via URL: `https://your-site.com/?trip=greece2026`

**Changing the default trip:**

Edit the `default` property in [js/trips-config.js](js/trips-config.js):
```javascript
const TRIPS_CONFIG = {
  default: 'greece2026',  // Changed from 'may2026'
  trips: { ... }
};
```

**URL Examples:**

```
# Default trip (no parameter)
https://your-site.com/

# Specific trip
https://your-site.com/?trip=may2026
https://your-site.com/?trip=greece2026

# With price mode locked
https://your-site.com/?trip=may2026&priceMode=villa
```

**Benefits:**
- Single file to edit for all trips ([js/trips-config.js](js/trips-config.js))
- Clean, shareable URLs with friendly trip names
- Past trips remain accessible
- No code duplication across trips
- Can manage multiple concurrent trip plannings

### Testing Locally
```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

**Requirements:**
- Google Sheet must be published to web (File → Share → Publish to web)
- Internet connection (to fetch from Google Sheets)

### Deployment
**GitHub Pages:**
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Set source to main branch, root folder (or specific folder if needed)
4. Share the URL: `https://username.github.io/repo-name/`

**Note:** The Google Sheets integration works on GitHub Pages - no additional configuration needed. Just make sure your Google Sheet remains published to web.

### URL Parameters for Customization

You can customize the page display using URL parameters to create tailored views for different audiences.

**Available Parameters:**

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `trip` | Trip name (e.g., `may2026`) | Default trip from config | Selects which trip to display |
| `priceMode` | `villa`, `family` | `family` | Locks price display mode and hides toggle |
| `sortOrder` | `rating`, `area`, `price` | `rating` | Sets initial sort order on page load |
| `showFilters` | `true`, `false` | `true` | Shows or hides filter controls |
| `showSort` | `true`, `false` | `true` | Shows or hides sort controls |

**URL Examples:**

```
# Default view (all controls visible, sorted by rating)
https://username.github.io/repo-name/

# Specific trip
https://username.github.io/repo-name/?trip=may2026

# Locked to Villa Price (toggle hidden)
https://username.github.io/repo-name/?priceMode=villa

# Sort by price on load
https://username.github.io/repo-name/?sortOrder=price

# Hide filters, show only villas
https://username.github.io/repo-name/?showFilters=false

# Clean viewing mode (all controls hidden)
https://username.github.io/repo-name/?showFilters=false&showSort=false

# Fully customized: specific trip, villa pricing, sorted by area, no controls
https://username.github.io/repo-name/?trip=may2026&priceMode=villa&sortOrder=area&showFilters=false&showSort=false
```

**Use Cases:**
- **Price-locked views**: Share with family members who only need one pricing option (`?priceMode=villa`)
- **Pre-sorted views**: Show cheapest options first (`?sortOrder=price`)
- **Simplified browsing**: Hide controls for less technical users (`?showFilters=false&showSort=false`)
- **Custom combinations**: Create highly targeted views for specific audiences

**Note:** The `villa_price` column in your Google Sheet must be populated for villa pricing to display.

### Mobile Optimization
- **Landscape iPhone (667x375)**: 2 cards side-by-side
- **Portrait mobile (375x667)**: Single column, easy scrolling
- Tested and working on both orientations

### Features
- ✓ **Multi-trip support** - Define multiple trips in one config file, access via URL parameters
- ✓ **URL customization** - Control sort order, hide/show filters and controls via URL parameters
- ✓ **Automated content updates** - Edit Google Sheet → Refresh website (no manual steps)
- ✓ Photo-first card layout (3:2 aspect ratio)
- ✓ Location tooltips with area ratings and descriptions
- ✓ All content visible upfront (no expand/collapse)
- ✓ Three-group information architecture with strategic spacing
- ✓ Unified color scheme (one text color + blue links)
- ✓ Amenities field for quick scanning of key features
- ✓ **Price toggle** - Switch between "Per Family" and "Per Villa" pricing (requires `villa_price` column)
- ✓ Flexible booking links (unlimited URLs per villa with custom labels, inline with pipes)
- ✓ Responsive mobile design (2 cards on landscape, 1 on portrait)
- ✓ No build tools or frameworks
- ✓ Direct Google Sheets integration with TSV parsing

## Design Philosophy

**Simplicity over decoration**: Every visual element must serve the decision-making process. Removed:

- Orange gradient borders (visual noise)
- Photo zoom effects (distraction)
- Quote marks and italics (harder to read)
- Multiple font colors (cognitive load)
- Expand/collapse interactions (friction)

**Show, don't hide**: With only 15 villas and a 1-2 week timeline, showing all content upfront is faster than progressive disclosure.

**Group related information**: Visual hierarchy through spacing, not color or decoration. Tight gaps within groups (0.25-0.5rem), clear breaks between groups (1rem).

See [latest_iteration.md](latest_iteration.md) for detailed design decisions, what we tried and rejected, and technical implementation notes.

---

## Documentation Maintenance

When making changes to the project:

**Update [readme.md](readme.md)** (this file) for:
- Changes to core principles or design philosophy
- Updates to the information architecture
- New features or removed features
- Changes to the JSON data structure
- Updates to testing/deployment instructions

**Update [latest_iteration.md](latest_iteration.md)** for:
- Recent changes (add to "Recent Changes" section with date)
- New "What We Tried and Rejected" entries with reasoning
- Updates to "What's Working Well" based on testing
- Technical implementation notes
- Detailed design decisions and their rationale

Both files should provide complete context for future work. Start new AI conversations by providing both files as context.
