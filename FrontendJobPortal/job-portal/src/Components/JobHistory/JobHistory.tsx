import { Tabs } from '@mantine/core';
import Card from './Card';
import { useEffect, useState } from 'react';
import { getAllJobs } from '@/Services/JobService';
import { useSelector } from 'react-redux';

const JobHistory = (props: any) => {
  const profile = useSelector((state: any) => state.profile);
  const user = useSelector((state: any) => state.user);
  const [activeTab, setActiveTab] = useState<any>('APPLIED');
  const [jobList, setJobList] = useState<any>([]);
  const [showList, setShowList] = useState<any>([]);

  useEffect(() => {
    getAllJobs()
      .then((res) => {
        setJobList(res);

        setShowList(
          res.filter((job: any) => {
            let found = false;
            job.applicant?.forEach((applicants: any) => {
              if (
                applicants.applicantId === user.id &&
                applicants.applicationStatus === "APPLIED"
              ) {
                found = true;
              }
            });
            return found;
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  }, [user.id]);

  const handleTabChange = (value: string | null) => {
    setActiveTab(value);

    if (value === "SAVED") {
      setShowList(jobList.filter((job: any) => profile.savedJobs?.includes(job.id)));
    } else {
      setShowList(
        jobList.filter((job: any) => {
          let found = false;
          job.applicant?.forEach((applicants: any) => {
            if (
              applicants.applicantId === user.id &&
              applicants.applicationStatus === value
            ) {
              found = true;
            }
          });
          return found;
        })
      );
    }
  };

  return (
    <div className="px-4 sm:px-6">
      <div className="text-xl sm:text-2xl font-semibold mb-5">Job History</div>
      <div>
        <Tabs variant="outline" radius="lg" value={activeTab} autoContrast onChange={handleTabChange}>
          <Tabs.List className="flex-wrap [&_button]:!text-xs sm:[&_button]:!text-base md:[&_button]:!text-lg [&_button]:!px-2.5 sm:[&_button]:!px-4 font-semibold mb-5 [&_button[data-active='true']]:text-amber-400">
            <Tabs.Tab value="APPLIED">Applied</Tabs.Tab>
            <Tabs.Tab value="SAVED">Saved</Tabs.Tab>
            <Tabs.Tab value="OFFERED">Offered</Tabs.Tab>
            <Tabs.Tab value="INTERVIEWING">Interviewing</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value={activeTab}>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {showList.map((item: any, index: any) => (
                <Card
                  key={index}
                  {...item}
                  {...{ [activeTab.toLowerCase()]: true }}
                />
              ))}
            </div>
          </Tabs.Panel>
        </Tabs>
      </div>
    </div>
  );
};

export default JobHistory;
