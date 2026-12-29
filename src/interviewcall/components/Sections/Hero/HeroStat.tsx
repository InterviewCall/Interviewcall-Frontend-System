import { usePathname } from 'next/navigation';
import { FC, useEffect, useState } from 'react';

import { HeroStatProps } from '@interviewcall/types';

const HeroStat: FC<HeroStatProps> = ({ stats, stat, index }) => {
  const pathName = usePathname();
  const [clientPathName, setClientPathName] = useState<string | null>(null);

  useEffect(() => {
    setClientPathName(
      pathName.replace(/^\/academy(?=\/|$)/, '') || '/'
    );
  }, [pathName]);

  const isJobSwitch = clientPathName === '/job-switch';

  return (
    <>
      {index != stats.length && index != 0 && (
        <div className="h-20 bg-gray-500 w-[5px]" />
      )}

      <div className="flex flex-col w-full items-center">
        <p className="text-white md:text-2xl text-sm font-bold">
          {clientPathName === null
            ? '\u00A0'
            : isJobSwitch
              ? stat.jobSwitchCount
              : stat.count}
        </p>

        <p className="text-white md:text-[18px] text-[9px] font-[400]">
          {stat.title.row1}
        </p>

        <p className="text-white md:text-[18px] text-[9px] font-[400]">
          {clientPathName === null
            ? '\u00A0'
            : isJobSwitch
              ? stat.title.jobSwitchRow2
              : stat.title.row2}
        </p>
      </div>
    </>
  );
};

export default HeroStat;