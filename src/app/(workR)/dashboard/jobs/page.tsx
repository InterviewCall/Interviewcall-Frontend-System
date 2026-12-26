import { Suspense } from "react";
import TripleDotLoader from "@/workr/components/TripleDotLoader";
import ExploreJobs from "@/workr/components/exploreJobs/ExploreJobs";

export default function Page() {
  return (
    <Suspense fallback={<TripleDotLoader />}>
      <ExploreJobs />
    </Suspense>
  );
}
