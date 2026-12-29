'use client';

import { usePathname } from 'next/navigation';

import AlumniSection from '@interviewcall/components/Sections/Alumni/AlumniSection';
import CurriculamSection from '@interviewcall/components/Sections/Curriculam/CurriculamSection';
// import EventSection from '@interviewcall/components/Sections/Event/EventSection';
import FAQSection from '@interviewcall/components/Sections/FAQ/FAQSection';
import HeroSection from '@interviewcall/components/Sections/Hero/HeroSection';
import IndustrySection from '@interviewcall/components/Sections/Industry/IndustrySection';
import LearnerSection from '@interviewcall/components/Sections/Learner/LearnerSection';
import { heroSectionDetails } from '@interviewcall/constant/heroSectionDetails';

export default function ClientJobSwitchPage() {
  const pathName = usePathname();
  const academyPath = pathName.replace(/^\/academy(?=\/|$)/, '') || '/';
  return (
    <div>
      <HeroSection title={heroSectionDetails[academyPath]?.title} description={heroSectionDetails[academyPath]?.description} />
      <AlumniSection />
      <IndustrySection />
      <CurriculamSection />
      <LearnerSection />
      {/* <EventSection /> */}
      <FAQSection />
    </div>
  );
}