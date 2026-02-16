// Trip Configuration
// Define multiple trips here with their Google Sheets URLs and page titles
// Access different trips via URL parameter: ?trip=may2026

const TRIPS_CONFIG = {
  // Default trip (used when no ?trip parameter is provided)
  default: 'may2026',

  // Trip definitions
  trips: {
    'may2026': {
      title: 'May 2026 Villa Options',
      googleSheetsUrl: 'https://docs.google.com/spreadsheets/d/1sB-0CUubMwKEb69M4-FS8MIrsU0misZdurImYb-2TqU'
    }

    // Add new trips here as needed:
    // 'greece2026': {
    //   title: 'Greece August 2026',
    //   googleSheetsUrl: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE'
    // },
    //
    // 'italy2027': {
    //   title: 'Italy Summer 2027',
    //   googleSheetsUrl: 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE'
    // }
  }
};
