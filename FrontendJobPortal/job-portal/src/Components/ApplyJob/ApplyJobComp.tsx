import { useNavigate } from "react-router-dom";
import { Divider } from '@mantine/core';
import ApplicationForm from "./ApplicationForm";
import { timeAgo } from "@/Services/Utilities";

const ApplyJobComp = (props: any) => {
  const navigate = useNavigate();

  return (
    <div className="w-full sm:w-5/6 md:w-3/4 lg:w-2/3 mx-auto py-4 sm:py-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-3 items-center min-w-0">
          <div className="p-3 bg-mine-shaft-800 rounded-lg shrink-0">
            <img className="h-12 sm:h-14" src={`/Icons/${props.company}.png`} alt="logo" />
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-xl sm:text-2xl">{props.jobTitle}</div>
            <div className="text-sm sm:text-lg text-mine-shaft-300">
              {props.company} &#x2022; {timeAgo(props.postTime)} &#x2022;{" "}
              {props.applicant ? props.applicant.length : 0} Applicants
            </div>
          </div>
        </div>
      </div>
      <Divider my="xl" />
      <ApplicationForm />
    </div>
  );
};

export default ApplyJobComp;
