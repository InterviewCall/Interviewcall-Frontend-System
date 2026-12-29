import { Suspense } from 'react';

import ClientHomePage from '@interviewcall/components/HomePage/ClientHomePage';
import LoaderForRoute from '@interviewcall/components/LoaderForRoute/LoaderForRoute';

export default function HomePage() {
  return (
    <Suspense fallback={<LoaderForRoute />}>
      <ClientHomePage />
    </Suspense>
  );
}