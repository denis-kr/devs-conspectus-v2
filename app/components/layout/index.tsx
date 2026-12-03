import { Header } from "../header";
import { Footer } from "../footer";
import { Outlet } from "react-router";
import type { ReactNode } from "react";

type RootLayoutProps = {
  children: ReactNode;
};

/** The desk: a toolbar on top, one sheet of paper per page, and a footer. */
export function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-6 sm:py-8">{children}</main>
      <Footer />
    </div>
  );
}

export default function Layout() {
  return (
    <RootLayout>
      <Outlet />
    </RootLayout>
  );
}
