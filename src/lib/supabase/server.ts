import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { ONE_MONTH_SECONDS } from "../cookies";

export async function createClient() {
  const cookieStore = await cookies();

  const rememberMe = cookieStore.get("remember_me")?.value === "true";

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },

        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              const isDeleting = value === "" || options.maxAge === 0;

              let cookieOptions = options;

              if (!isDeleting) {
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

              cookieStore.set(name, value, cookieOptions);
            });
          } catch {
            // Cookie updates are not allowed in Server Components.
            // Session cookies are refreshed in the proxy instead.
          }
        },
      },
    },
  );
}
