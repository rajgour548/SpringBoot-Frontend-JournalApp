
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export function buildGoogleAuthUrl(): string {
  return `${BACKEND_URL}/oauth2/authorization/google`;
}

export function openGooglePopup(url: string) {
  const width = 500;
  const height = 600;
  const left = window.screen.width / 2 - width / 2;
  const top = window.screen.height / 2 - height / 2;

  return window.open(
    url,
    "Google Login",
    `width=${width},height=${height},top=${top},left=${left}`
  );
}
