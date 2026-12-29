import { Suspense } from 'react';

import ClientFullstackMernPage from '@interviewcall/components/FullstackMernPage/ClientFullstackMernPage';
import LoaderForRoute from '@interviewcall/components/LoaderForRoute/LoaderForRoute';

export default function FullstackMernPage() {
  return (
    <Suspense fallback={<LoaderForRoute />}>
      <ClientFullstackMernPage />
    </Suspense>
  );
}