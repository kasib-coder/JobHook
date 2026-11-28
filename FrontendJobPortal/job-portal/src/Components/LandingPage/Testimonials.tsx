import { testimonials } from '@/Data/Data';
import { Rating } from '@mantine/core';
import { Avatar } from '@mantine/core';

const Testimonials = () => {
  return (
    <div className="mt-12 sm:mt-20 pb-5 px-4">
      <div className="text-2xl sm:text-4xl mb-3 font-semibold text-mine-shaft-100 text-center">
        What <span className="text-amber-400">Users</span> say about us?
      </div>

      <div className="flex flex-wrap justify-center gap-6 mt-6 sm:mt-10 max-w-7xl mx-auto">
        {testimonials.map((data, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 w-full sm:w-[46%] lg:w-[22%] p-4
             border border-amber-400 rounded-xl bg-mine-shaft-950/50"
          >
            <div className="flex items-center gap-3">
              <Avatar className="!h-12 !w-12 sm:!h-14 sm:!w-14" src="avtar1.png" alt="avatar" />
              <div>
                <div className="text-base sm:text-lg text-mine-shaft-100 font-semibold">{data.name}</div>
                <Rating value={data.rating} fractions={2} readOnly size="sm" />
              </div>
            </div>
            <div className="text-xs sm:text-sm text-mine-shaft-300 leading-relaxed">
              {data.testimonial}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
