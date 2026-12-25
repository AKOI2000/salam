// app/(main)/layout.js
import Navbar from "@/app/_components/Navbar";
import Footer from "@/app/_components/Footer";
import Cursor from "@/app/_components/Cursor";
import PageTransitionOverlay from "@/app/_components/PageTransitionOverlay";
import PostHogProvider from "@/app/context/PostHogProvider";
import PostHogPageView from "@/app/context/PostHogPageView";
import { MotionProvider } from "@/app/context/MotionContext";
import { Suspense } from "react";

export default function PublicLayout({ children }) {
  return (
    <PostHogProvider>
      <MotionProvider>
        <Suspense fallback={null}>
          <PostHogPageView />
        </Suspense>
        <Navbar />
        <PageTransitionOverlay />
        <Cursor />
        <main>{children}</main>
        <Footer />
      </MotionProvider>
    </PostHogProvider>
  );
}
