import { Tabs } from '@mantine/core';
import PostedJobCard from './PostedJobCard';
import { useEffect, useState } from 'react';

const PostedJob = (props: any) => {
  const [activeTab, setActiveTab] = useState<string | null>('ACTIVE');

  useEffect(() => {
    setActiveTab(props.job?.jobStatus || 'ACTIVE');
  }, [props.job]);

  return (
    <div className="w-full lg:w-1/3 xl:w-1/4 mt-4">
      <div className="text-2xl sm:text-3xl font-semibold my-2 mb-4">Jobs</div>

      <div>
        <Tabs variant="pills" radius="sm" defaultValue="gallery" autoContrast value={activeTab} onChange={setActiveTab}>
          <Tabs.List className="flex-wrap gap-1.5 [&_button[aria-selected='false']]:bg-mine-shaft-900 font-medium [&_button]:!text-xs sm:[&_button]:!text-sm [&_button]:!px-2.5 sm:[&_button]:!px-4">
            <Tabs.Tab value="ACTIVE">
              Active [{props.jobList?.filter((job: any) => job?.jobStatus === "ACTIVE").length || 0}]
            </Tabs.Tab>
            <Tabs.Tab value="DRAFT">
              Drafts [{props.jobList?.filter((job: any) => job?.jobStatus === "DRAFT").length || 0}]
            </Tabs.Tab>
            <Tabs.Tab value="CLOSED">
              Closed [{props.jobList?.filter((job: any) => job?.jobStatus === "CLOSED").length || 0}]
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 mt-4">
        {props.jobList
          ?.filter((job: any) => job?.jobStatus === activeTab)
          .map((item: any, index: any) => (
            <PostedJobCard key={index} {...item} />
          ))}
      </div>
    </div>
  );
};

export default PostedJob;
