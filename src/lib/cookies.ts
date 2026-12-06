export const ONE_MONTH_SECONDS = 30 * 24 * 60 * 60;

export function setRememberMe(rememberMe: boolean) {
  if (rememberMe) {
    document.cookie = "remember_me=true; path=/; max-age=2592000; SameSite=Lax";
  } else {
    document.cookie = "remember_me=false; path=/; SameSite=Lax";
  }
}
