'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// import AlumniSection from '@interviewcall/components/Sections/Alumni/AlumniSection';
// import CurriculamSection from '@interviewcall/components/Sections/Curriculam/CurriculamSection';
// import EventSection from '@interviewcall/components/Sections/Event/EventSection';
// import FAQSection from '@interviewcall/components/Sections/FAQ/FAQSection';
// import HeroSection from '@interviewcall/components/Sections/Hero/HeroSection';
// import IndustrySection from '@interviewcall/components/Sections/Industry/IndustrySection';
// import LearnerSection from '@interviewcall/components/Sections/Learner/LearnerSection';
// import { heroSectionDetails } from '@interviewcall/constant/heroSectionDetails';
import LoaderForRoute from '../LoaderForRoute/LoaderForRoute';

export default function ClientHomePage() {
  const router = useRouter();
  // const pathName = usePathname();

  useEffect(() => {
    router.push('/academy/job-switch');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div>
      {/* <HeroSection title={heroSectionDetails[pathName]?.title} description={heroSectionDetails[pathName]?.description} />
      <AlumniSection />
      <IndustrySection />
      <CurriculamSection />
      <LearnerSection />
      <EventSection />
      <FAQSection /> */}
      <LoaderForRoute />
    </div>
  );
}