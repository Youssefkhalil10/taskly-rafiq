import {
  createBrowserClient,
  parseCookieHeader,
  serializeCookieHeader,
} from "@supabase/ssr";
import { ONE_MONTH_SECONDS } from "../cookies";
const REMEMBER_ME_COOKIE = "remember_me";

function isRememberMeEnabled() {
  if (typeof document === "undefined") return false;

  const cookies = parseCookieHeader(document.cookie); //read cookie

  return cookies.some(
    (cookie) => cookie.name === REMEMBER_ME_COOKIE && cookie.value === "true",
  );
}

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  {
    cookies: {
      getAll() {
        if (typeof document === "undefined") return [];

        return parseCookieHeader(document.cookie);
      },

      setAll(cookiesToSet) {
        if (typeof document === "undefined") return;

        const rememberMe = isRememberMeEnabled();

        cookiesToSet.forEach(({ name, value, options }) => {
          let cookieOptions = options;

          // Keep cookie deletion behavior unchanged.
          if (value !== "" && options.maxAge !== 0) {
            if (rememberMe) {
              cookieOptions = {
                ...options,
                maxAge: ONE_MONTH_SECONDS,
              };
            } else {
              const sessionOptions = Object.fromEntries(
                Object.entries(options).filter(
                  ([key]) => key !== "maxAge" && key !== "expires",
                ),
              );

              cookieOptions = sessionOptions;
            }
          }
          document.cookie = serializeCookieHeader(name, value, cookieOptions); //convert cookie so, browser can read it
        });
      },
    },
  },
);
