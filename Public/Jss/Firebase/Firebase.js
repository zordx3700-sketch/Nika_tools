// Firebase web config is NOT a secret (security comes from Auth + Rules). Replace placeholders from Console > Project settings.
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
// Optional App Check (reCAPTCHA v3 site key). Leave placeholder to disable.
export const APP_CHECK_SITE_KEY = "YOUR_RECAPTCHA_V3_SITE_KEY";
