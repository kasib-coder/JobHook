import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

interface NavLinksProps {
  onLinkClick?: () => void;
  isMobile?: boolean;
}

const NavLinks = ({ onLinkClick, isMobile }: NavLinksProps) => {
  const user = useSelector((state: any) => state.user);
  const location = useLocation();

  const links = [
    { name: "Find Jobs", url: "find-jobs" },
    { name: "Find Talent", url: "find-talent" },
    { name: "Post Job", url: "post-job/0" },
    { name: "Posted Job", url: "posted-job/0" },
    { name: "Job History", url: "job-history" },
    ...(isMobile
      ? user
        ? [{ name: "Profile", url: "profile" }]
        : [
          { name: "Login", url: "login" },
          { name: "SignUp", url: "signup" },
        ]
      : [{ name: "SignUp", url: "signup" }]),
  ];

  return (
    <div className={`flex ${isMobile ? "flex-col gap-3 text-base" : "gap-2 xl:gap-5 text-sm xl:text-base text-mine-shaft-300 h-full items-center whitespace-nowrap"}`}>
      {links.map((link, index) => (
        <div
          key={index}
          className={` ${location.pathname === "/" + link.url
            ? "border-amber-400 text-amber-400 font-semibold"
            : "border-transparent text-mine-shaft-300 hover:text-amber-400"
            } ${isMobile ? "border-l-[3px] pl-3 py-2" : "border-t-[3px] h-full flex items-center"} transition-colors`}
        >
          <Link
            to={"/" + link.url}
            onClick={onLinkClick}
            className="focus:outline-none focus:ring-1 focus:ring-mine-shaft-500 rounded px-1.5 xl:px-2.5 py-1 block w-full"
          >
            {link.name}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default NavLinks;
