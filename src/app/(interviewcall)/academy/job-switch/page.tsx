import { Suspense } from 'react';

import ClientJobSwitchPage from '@interviewcall/components/JobSwitchPage/ClientJobSwitchPage';
import LoaderForRoute from '@interviewcall/components/LoaderForRoute/LoaderForRoute';

export default function JobSwitchPage() {
  return (
    <Suspense fallback={<LoaderForRoute />}>
      <ClientJobSwitchPage />
    </Suspense>
  );
}