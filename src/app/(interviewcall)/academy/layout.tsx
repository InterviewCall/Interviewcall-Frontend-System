import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import * as React from "react";
import { Toaster } from "react-hot-toast";

import "@interviewcall/styles/globals.css";
import "@interviewcall/styles/colors.css";

import Header from "@interviewcall/components/Header/Header";
import MainContainer from "@interviewcall/components/MainContainer/MainContainer";
import FooterSection from "@interviewcall/components/Sections/Footer/FooterSection";
import { siteConfig } from "@interviewcall/constant/config";
import StoreProvider from "@interviewcall/app/StoreProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
};

async function AcademyRuntime({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  return (
    <div className="bg-white font-inter">
      <StoreProvider>
        <Header />
        <Toaster position="top-center" />
        <MainContainer>{children}</MainContainer>
      </StoreProvider>
      <FooterSection />
    </div>
  );
}

export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <AcademyRuntime>{children}</AcademyRuntime>
    </Suspense>
  );
}
