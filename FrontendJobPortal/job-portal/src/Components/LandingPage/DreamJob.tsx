import { TextInput, Avatar } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';

const DreamJob = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center px-4 sm:px-8 lg:px-16 py-8 sm:py-12 gap-8 lg:gap-4">
      <div className="flex flex-col w-full lg:w-[48%] gap-4 text-center lg:text-left items-center lg:items-start">
        <div className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-mine-shaft-100 [&>span]:text-amber-400">
          Find your <span>dream</span> <span>job</span> with us
        </div>
        <div className="text-base sm:text-lg text-mine-shaft-200 max-w-xl">
          Good life begins with a good company. Start explore thousands of jobs in one place.
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-3 w-full max-w-lg">
          <TextInput
            className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100 flex-1"
            variant="unstyled"
            label="Job Title"
            placeholder="Software Engineer"
          />
          <TextInput
            className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100 flex-1"
            variant="unstyled"
            label="Job Type"
            placeholder="Fulltime"
          />
          <div className="flex items-center justify-center h-12 sm:h-auto w-full sm:w-16 bg-amber-400 text-mine-shaft-950 rounded-lg p-2 hover:bg-amber-500 cursor-pointer transition">
            <IconSearch className="h-6 w-6" />
          </div>
        </div>
      </div>

      <div className="w-full lg:w-[52%] flex items-center justify-center mt-6 lg:mt-0">
        <div className="w-full max-w-[18rem] sm:max-w-[22rem] md:max-w-[26rem] lg:max-w-[28rem] relative">
          <img src="/Boy.png" alt="Boy" className="w-full h-auto object-contain" />

          <div className="absolute right-0 sm:-right-8 lg:-right-11 w-fit top-[50%] border-amber-400 border rounded-lg p-1.5 sm:p-2 backdrop-blur-md bg-mine-shaft-950/70 scale-90 sm:scale-100 origin-right">
            <div className="text-center mb-1 text-[11px] sm:text-sm text-mine-shaft-100">100k+ got job</div>
            <Avatar.Group>
              <Avatar src="avtar1.png" size="sm" />
              <Avatar src="avtar2.png" size="sm" />
              <Avatar src="avtar3.png" size="sm" />
              <Avatar size="sm">+5</Avatar>
            </Avatar.Group>
          </div>

          <div className="absolute left-0 sm:-left-6 lg:-left-8 w-fit top-[27%] border-amber-400 border rounded-lg p-1.5 sm:p-2 backdrop-blur-md bg-mine-shaft-950/70 gap-1 flex flex-col scale-90 sm:scale-100 origin-left">
            <div className="flex gap-2 items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 p-1 bg-mine-shaft-950 rounded-lg flex items-center justify-center">
                <img src="/Google.png" alt="google" className="h-6 w-6 sm:h-8 sm:w-8 object-contain" />
              </div>
              <div className="text-xs sm:text-sm text-mine-shaft-100">
                <div className="font-semibold">Software Engineer</div>
                <div className="text-mine-shaft-300 text-xs">New York</div>
              </div>
            </div>
            <div className="flex gap-2 justify-around text-mine-shaft-300 text-[10px] sm:text-xs">
              <span>1 day ago</span>
              <span>120 Applicants</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DreamJob;
