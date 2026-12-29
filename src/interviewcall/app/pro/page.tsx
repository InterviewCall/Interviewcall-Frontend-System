import { Suspense } from 'react';

import LoaderForRoute from '@interviewcall/components/LoaderForRoute/LoaderForRoute';
import ClientProgramPage from '@interviewcall/components/ProgramPage/ClientProgramPage';

export default function ProgramPage() {
  return (
    <Suspense fallback={<LoaderForRoute />}>
      <ClientProgramPage />
    </Suspense>
  );
}