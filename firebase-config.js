// The real Firebase config is NOT stored in this repository.
// The GitHub Actions workflow (.github/workflows/pages.yml) writes it from the FIREBASE_CONFIG_JS
// repository secret when it deploys the site. Opened locally, the site runs in demo mode.
// Note: a Firebase web key is always visible to visitors of the live site; it is restricted in
// Google Cloud to this site's domains and to the Auth + Firestore APIs, and Firestore rules protect the data.
window.FIREBASE_CONFIG = null;
