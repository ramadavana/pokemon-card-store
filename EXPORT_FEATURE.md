# Pokemon Export Feature

## Overview
A new data export feature has been added to the Pokemon Card Store that allows users to export Pokemon data to CSV and Excel formats.

## Features

### Export Capabilities
- **CSV Export**: Export data as comma-separated values (`.csv`)
- **Excel Export**: Export data as Excel spreadsheets (`.xlsx`)

### Export Options
1. **Current Page**: Export only the Pokemon visible on the current page
   - Includes the active search, sort, and type filters
   - Shows count of Pokemon being exported

2. **All Filtered Results**: Export all Pokemon matching current filters
   - Only shown when there are more Pokemon than the current page displays
   - Exports all search, sort, and type filter results
   - Shows total count of Pokemon being exported

### Data Exported
Each Pokemon record includes three columns:
- **Name**: The Pokemon's name
- **Price**: Calculated as base_experience + id
- **Description**: Pokemon type(s) (e.g., "Fire, Flying-type Pokemon")

## UI Location
The export controls are located on the main page (`/`), positioned between the search/sort/filter controls and the Pokemon grid. They appear in a blue-highlighted section with:
- Clear labeling of what data will be exported
- Download buttons with visual icons
- Success notifications after export

## Implementation Details

### Files Created/Modified

#### New Files:
- **`src/lib/export.ts`**: Core export utilities
  - `toCsv()`: Converts data to CSV format
  - `downloadCsv()`: Triggers CSV download
  - `downloadExcel()`: Generates and downloads Excel files
  - `formatPrice()`: Calculates Pokemon price
  - `formatDescription()`: Formats Pokemon type description

#### Modified Files:
- **`src/app/page.tsx`**: 
  - Added import for export utilities and Download icon
  - Added four export handler functions
  - Added export controls UI section

### Technical Notes
- Uses native browser Blob API for file generation
- Excel files are generated using XML format (SpreadsheetML)
- No external dependencies required for CSV or Excel generation
- Proper CSV escaping for special characters and quotes
- XML escaping for Excel format
- Toast notifications inform users of successful exports

## Usage

### For Current Page
1. Navigate to the Pokemon store home page
2. Apply any search, sort, or type filters (optional)
3. In the "Export Pokemon Data" section, click:
   - **Export as CSV** for comma-separated format
   - **Export as Excel** for spreadsheet format
4. File downloads to your computer

### For All Filtered Results
1. Apply search, sort, or type filters
2. If there are more Pokemon than one page, the "All Filtered Results" section appears
3. Click the corresponding export button to download all matching Pokemon

## File Naming
Files are automatically named with timestamps/context:
- Current page: `pokemon-export-page-{currentPageNumber}.csv|xlsx`
- All filtered: `pokemon-export-all-filtered.csv|xlsx`

## Browser Support
Works on all modern browsers supporting:
- Blob API
- URL.createObjectURL()
- Download attribute on anchor elements
