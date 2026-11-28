import { IconMapPin } from '@tabler/icons-react';
import { Divider, Avatar, Tabs } from '@mantine/core';
import AboutComp from './AboutComp';
import CompanyJobs from './CompanyJobs';
import CompanyEmployees from './CompanyEmployees';

const Company = () => {
  return (
    <div className="w-full lg:w-3/4">
      <div className="relative">
        <img
          className="rounded-t-2xl w-full h-36 sm:h-48 object-cover"
          src="/Profile/banner.png"
          alt="banner"
        />
        <img
          className="w-24 h-24 sm:w-36 sm:h-36 rounded-2xl sm:rounded-3xl -bottom-12 sm:-bottom-16 absolute left-4 sm:left-5 p-2 sm:p-3 bg-mine-shaft-900 border-mine-shaft-950 border-4 sm:border-8 object-contain"
          src="/Icons/Google.png"
          alt="logo"
        />
      </div>
      <div className="px-2 sm:px-3 mt-14 sm:mt-20">
        <div className="text-2xl sm:text-3xl font-semibold flex flex-wrap justify-between items-center gap-2">
          Google
          <Avatar.Group>
            <Avatar src="/avtar1.png" size="sm" />
            <Avatar src="/avtar.png" size="sm" />
            <Avatar src="/avtar2.png" size="sm" />
            <Avatar size="sm">+10k</Avatar>
          </Avatar.Group>
        </div>

        <div className="flex gap-1 text-base sm:text-lg text-mine-shaft-400 items-center mt-1">
          <IconMapPin className="h-5 w-5" stroke={1.5} />
          New York
        </div>
        <Divider size="xs" my="xl" mx={3} />

        <div>
          <Tabs variant="outline" radius="lg" defaultValue="about">
            <Tabs.List className="flex-wrap [&_button]:!text-sm sm:[&_button]:!text-lg [&_button]:!px-3 sm:[&_button]:!px-4 font-semibold mb-5 [&_button[data-active='true']]:text-amber-400">
              <Tabs.Tab value="about">About</Tabs.Tab>
              <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
              <Tabs.Tab value="employees">Employee</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="about">
              <AboutComp />
            </Tabs.Panel>
            <Tabs.Panel value="jobs">
              <CompanyJobs />
            </Tabs.Panel>
            <Tabs.Panel value="employees">
              <CompanyEmployees />
            </Tabs.Panel>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Company;
