import { work } from '../../Data/Data';
import { Avatar } from '@mantine/core';

const Working = () => {
  return (
    <div className="mt-12 sm:mt-20 pb-5 px-4">
      <div className="text-2xl sm:text-4xl mb-3 font-semibold text-mine-shaft-100 text-center">
        How it <span className="text-amber-400">Works</span>
      </div>

      <div className="text-sm sm:text-base mb-8 text-mine-shaft-300 text-center w-11/12 sm:w-3/4 md:w-1/2 mx-auto">
        Effortlessly navigate through the process and land your dream job.
      </div>

      <div className="flex flex-col lg:flex-row px-4 sm:px-8 lg:px-16 gap-10 justify-around items-center">
        <div className="relative w-full max-w-[20rem] sm:max-w-[26rem] md:max-w-[28rem] flex justify-center">
          <img className="w-full h-auto object-contain" src="/Working/Girl.png" alt="Girl" />

          <div className="flex w-32 sm:w-36 flex-col items-center gap-1 top-[15%] absolute right-0
                border border-amber-400 rounded-xl py-3 px-1 backdrop-blur-md bg-mine-shaft-950/70">
            <Avatar className="!h-12 !w-12 sm:!h-16 sm:!w-16" src="avtar2.png" alt="Profile" />
            <div className="text-xs sm:text-sm font-semibold text-mine-shaft-200 text-center">
              Completed Your Profile
            </div>
            <div className="text-[10px] sm:text-xs text-mine-shaft-300">
              70% Completed
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 sm:gap-8 w-full max-w-xl">
          {work.map((item, index) => (
            <div key={index} className="flex items-center gap-4 mx-0 sm:mx-4">
              <div className="p-3 bg-amber-300 rounded-full shrink-0">
                <img className="h-10 w-10 sm:h-12 sm:w-12 rounded-full" src={`/Working/${item.name}.png`} alt={item.name} />
              </div>
              <div>
                <div className="text-mine-shaft-100 text-lg sm:text-xl font-semibold">{item.name}</div>
                <div className="text-mine-shaft-300 text-sm">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Working;
