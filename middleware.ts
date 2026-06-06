import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware() {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/submit/:path*",
    "/r/:slug/submit",
    "/settings/:path*",
    "/profile/:path*",
    "/api/posts/:path*",
    "/api/votes/:path*",
    "/api/comments/:path*",
  ],
};
