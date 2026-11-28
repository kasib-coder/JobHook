import { jobCategory } from '@/Data/Data';
import { Carousel } from '@mantine/carousel';
import { ArrowRightIcon, ArrowLeftIcon } from '@phosphor-icons/react';

const JobCategory = () => {
  return (
    <div className="mt-12 sm:mt-20 pb-5 px-4 sm:px-8">
      <div className="text-2xl sm:text-4xl mb-3 font-semibold text-mine-shaft-100 text-center">
        Browse <span className="text-amber-400">Job</span> Category
      </div>

      <div className="text-sm sm:text-base mb-8 text-mine-shaft-300 text-center w-11/12 sm:w-3/4 md:w-1/2 mx-auto">
        Explore diverse job opportunities tailored to your skills. Start your career journey today!
      </div>

      <Carousel
        slideSize={{ base: '100%', xs: '80%', sm: '50%', md: '33.333333%', lg: '25%' }}
        slideGap={{ base: 'sm', sm: 'md' }}
        className="focus-visible:[&_button]:!outline-none
         [&_button]:!bg-amber-400 [&_button]:!border-none [&_button]:hover:opacity-75
         [&_button]:opacity-85 lg:[&_button]:opacity-0 lg:hover:[&_button]:opacity-100"
        emblaOptions={{ loop: true, dragFree: false, align: 'center' }}
        nextControlIcon={<ArrowRightIcon className="h-6 w-6 sm:h-8 sm:w-8" />}
        previousControlIcon={<ArrowLeftIcon className="h-6 w-6 sm:h-8 sm:w-8" />}
      >
        {jobCategory.map((category, index) => (
          <Carousel.Slide key={index}>
            <div className="flex flex-col items-center max-w-[16rem] mx-auto gap-2 border border-amber-400 
                  p-5 rounded-xl hover:cursor-pointer hover:shadow-[0_0_5px_2px_black] !shadow-amber-300
                  my-5 transition duration-300 ease-in-out">
              <div className="p-2 bg-amber-300 rounded-full">
                <img className="h-8 w-8" src={`/Category/${category.name}.png`} alt={category.name} />
              </div>
              <div className="text-mine-shaft-100 text-lg sm:text-xl font-semibold text-center">
                {category.name}
              </div>
              <div className="text-sm text-center text-mine-shaft-300">{category.desc}</div>
              <div className="text-amber-300 text-base sm:text-lg">{category.jobs}</div>
            </div>
          </Carousel.Slide>
        ))}
      </Carousel>
    </div>
  );
};

export default JobCategory;
