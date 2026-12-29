import { Suspense } from 'react';

import LoaderForRoute from '@interviewcall/components/LoaderForRoute/LoaderForRoute';
import ClientTransformerPage from '@interviewcall/components/TransFormerPage/ClientTransFormerPage';

export default function JobSwitchPage() {
  return (
    <Suspense fallback={<LoaderForRoute />}>
      <ClientTransformerPage />
    </Suspense>
  );
}