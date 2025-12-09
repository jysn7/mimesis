/**
 * Clerk Provider Setup
 * 
 * To enable Clerk authentication in your app:
 * 
 * 1. Install dependencies:
 *    npm install @clerk/nextjs
 * 
 * 2. Set environment variables in .env.local:
 *    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
 *    CLERK_SECRET_KEY=your_secret_key
 * 
 * 3. Get your keys from: https://dashboard.clerk.com
 * 
 * 4. Uncomment the provider setup below in layout.tsx:
 * 
 *    import { ClerkProvider } from "@clerk/nextjs";
 * 
 *    export default function RootLayout({
 *      children,
 *    }: {
 *      children: React.ReactNode;
 *    }) {
 *      return (
 *        <ClerkProvider>
 *          <html lang="en">
 *            <body>{children}</body>
 *          </html>
 *        </ClerkProvider>
 *      );
 *    }
 * 
 * 5. Update middleware.ts with your protected routes
 * 
 * 6. Use useAuth() hook in components to access user data:
 *    
 *    import { useAuth } from "@clerk/nextjs";
 *    
 *    export function MyComponent() {
 *      const { userId, isLoaded } = useAuth();
 *      if (!isLoaded) return <div>Loading...</div>;
 *      return <div>{userId}</div>;
 *    }
 */

// Scaffolding complete - ready for Clerk setup!
export {};
