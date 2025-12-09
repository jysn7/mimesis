// // import { clerkMiddleware } from "@clerk/nextjs/server";

/**
 * Clerk Middleware Setup
 * 
 * To enable Clerk authentication:
 * 1. Install: npm install @clerk/nextjs
 * 2. Set CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY in .env.local
 * 3. Uncomment the Clerk middleware logic below
 * 
 * Protected routes should be added to the matcher or checked in route handlers
 */

export function middleware() {
  // TODO: Uncomment and add Clerk auth logic when ready
  // const { userId } = await auth();
  // if (!userId && request.nextUrl.pathname === "/add-project") {
  //   return redirectToSignIn({ returnBackUrl: request.url });
  // }
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
