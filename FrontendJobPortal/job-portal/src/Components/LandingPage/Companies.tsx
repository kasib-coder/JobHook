import { companies } from "../../Data/Data";
import Marquee from "react-fast-marquee";

const Companies = () => {
  return (
    <div className="mt-12 sm:mt-20 pb-5 px-4">
      <div className="text-2xl sm:text-4xl mb-6 sm:mb-10 font-semibold text-mine-shaft-100 text-center">
        Trusted By <span className="text-amber-400">1000+</span> Companies
      </div>

      <Marquee pauseOnHover={true}>
        {companies.map((company, index) => (
          <div
            key={index}
            className="mx-2 sm:mx-4 px-2 py-1 hover:bg-mine-shaft-900 rounded-md cursor-pointer transition"
          >
            <img className="h-10 sm:h-14 object-contain" src={`/Companies/${company}.png`} alt={company} />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Companies;
