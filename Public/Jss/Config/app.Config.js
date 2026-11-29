// App settings (no secrets here).
export const ADMIN_WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER"; // digits only, with country code
export const ADMIN_MESSAGE = "Hello Admin, I am interested in accessing NIKA AI. Please provide access.";
// Login "ID" -> Firebase account email: <id>@<AUTH_EMAIL_DOMAIN>. Create the admin user with this email in Firebase Console.
export const AUTH_EMAIL_DOMAIN = "YOUR_AUTH_EMAIL_DOMAIN"; // e.g. nika-admin.local
// "code" = SVG character, "image" = your own image/asset
export const CHARACTER_MODE = "code";
export const CHARACTER_IMAGE = "assets/character.jpg";
export const DIALOGUE = {
  initial: "To access this account, contact admin.",
  askPassword: "Now enter the password.",
  askId: "Now enter the ID.",
  failure: "Login failed. Please try again.",
  success: "Welcome."
};
