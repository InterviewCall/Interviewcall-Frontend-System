import { Suspense } from "react";
import StoreProvider from "./StoreProvider";
import QueryProvider from "@/workr/components/QueryProvider";
import { Toaster } from "sonner";

export default function WorkRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <StoreProvider>
        <QueryProvider>
          <Toaster richColors position="top-right" theme="light" />
          {children}
        </QueryProvider>
      </StoreProvider>
    </Suspense>
  );
}