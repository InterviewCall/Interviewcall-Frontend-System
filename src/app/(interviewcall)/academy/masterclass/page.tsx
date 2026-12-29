

import { FC, Suspense } from 'react';

import StoreProvider from '@interviewcall/app/StoreProvider';
import LoaderForRoute from '@interviewcall/components/LoaderForRoute/LoaderForRoute';
import MasterClass from '@interviewcall/components/MasterClass/MasterClass';

const Page: FC = () => {
  return (
    <StoreProvider>
      <Suspense fallback={<LoaderForRoute />}>
        <MasterClass />
      </Suspense>
    </StoreProvider>
  );
};

export default Page;
