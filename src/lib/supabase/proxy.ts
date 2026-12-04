import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

const ONE_MONTH_SECONDS = 30 * 24 * 60 * 60;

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

  const { data } = await supabase.auth.getClaims();

  const claims = data?.claims;

  const isProjectRoute =
    request.nextUrl.pathname === "/project" ||
    request.nextUrl.pathname.startsWith("/project/");

  if (!claims && isProjectRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";

    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
