import { IconAnchor, IconBrandX, IconBrandInstagram, IconBrandFacebook } from '@tabler/icons-react';
import { footerLinks } from '../../Data/Data';
import { useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  return location.pathname !== "/signup" && location.pathname !== "/login" ? (
    <div className="pt-16 sm:pt-20 pb-8 flex flex-col md:flex-row flex-wrap gap-8 justify-around px-6 sm:px-12 md:px-16 bg-mine-shaft-950 font-['poppins'] border-t border-mine-shaft-800">
      {/* 1. Left branding column */}
      <div className="w-full md:w-1/4 flex flex-col gap-4">
        <div className="flex gap-2 items-center text-amber-400">
          <IconAnchor className="h-6 w-6" stroke={2.5} />
          <div className="text-xl font-semibold">JobHook</div>
        </div>
        <div className="text-sm text-mine-shaft-300 leading-relaxed">
          Job portal with user profiles, skill updates, certification, work experience, and admin job posting.
        </div>
        <div className="flex gap-3 text-amber-400 [&>div]:bg-mine-shaft-900 [&>div]:p-2 [&>div]:rounded-full [&>div]:cursor-pointer hover:[&>div]:bg-mine-shaft-700 transition">
          <div><IconBrandFacebook size={18} /></div>
          <div><IconBrandInstagram size={18} /></div>
          <div><IconBrandX size={18} /></div>
        </div>
      </div>

      {/* 2. Dynamic links */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-6 sm:gap-12 lg:gap-16 w-full md:w-auto">
        {footerLinks.map((item, index) => (
          <div key={index} className="min-w-[110px]">
            <div className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-amber-400">
              {item.title}
            </div>
            {item.links.map((link, idx) => (
              <div
                key={idx}
                className="text-mine-shaft-300 text-sm hover:text-amber-400 cursor-pointer mb-2 hover:translate-x-1 transition duration-200 ease-in-out"
              >
                {link}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  ) : null;
};

export default Footer;
