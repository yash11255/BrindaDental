import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Treatment Media Dashboard | Dr. Bindra Dental Care Centre",
    template: "%s | Clinic Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#faf7f4] text-ink">{children}</div>;
}
