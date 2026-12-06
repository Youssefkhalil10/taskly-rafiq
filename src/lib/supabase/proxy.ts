import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { ONE_MONTH_SECONDS } from "../cookies";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const rememberMe = request.cookies.get("remember_me")?.value === "true";

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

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

            supabaseResponse.cookies.set(name, value, cookieOptions);
          });
        },
      },
    },
  );

  return supabaseResponse;
}
