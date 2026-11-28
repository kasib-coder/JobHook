import { IconBookmark, IconBookmarkFilled } from '@tabler/icons-react';
import { Button, Divider, ActionIcon } from '@mantine/core';
import { Link } from "react-router-dom";
import { card } from "@/Data/JobDescData";
//@ts-ignore
import DOMPurify from 'dompurify';
import { timeAgo } from '@/Services/Utilities';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '@/Slices/ProfileSlice';
import { useEffect, useState } from 'react';
import { postJob } from '@/Services/JobService';
import { errorNotification, SuccessNotification } from '@/Services/NotificationService';

const Job = (props: any) => {
  const dispatch = useDispatch();
  const [applied, setApplied] = useState(false);
  const user = useSelector((state: any) => state.user);
  const profile = useSelector((state: any) => state.profile);
  const data = DOMPurify.sanitize(props.description);

  const handleSavedJob = () => {
    let savedJobs: any = [...(profile?.savedJobs || [])];

    if (savedJobs?.includes(props.id)) {
      savedJobs = savedJobs?.filter((id: any) => id !== props.id);
    } else {
      savedJobs = [...savedJobs, props.id];
    }

    let updatedProfile = { ...profile, savedJobs: savedJobs };
    dispatch(changeProfile(updatedProfile));
  };

  useEffect(() => {
    if (props.applicant?.filter((applicant: any) => applicant.applicantId === user.id).length > 0) {
      setApplied(true);
    } else {
      setApplied(false);
    }
  }, [props, user.id]);

  const handleClosed = () => {
    postJob({ ...props, jobStatus: "CLOSED" })
      .then((res) => {
        SuccessNotification("success", "Job Closed Successfully");
      })
      .catch((err) => {
        errorNotification("Error", err.response.data.errorMessage);
      });
  };

  return (
    <div className={props.edit ? "w-full" : "w-full lg:w-2/3"}>
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex gap-3 items-center">
          <div className="!w-auto shrink-0 p-3 bg-mine-shaft-800 rounded-lg">
            <img className="h-12 sm:h-14" src={`/Icons/${props.company}.png`} alt="logo" />
          </div>
          <div>
            <div className="font-semibold text-xl sm:text-2xl">{props.jobTitle}</div>
            <div className="text-sm sm:text-lg text-mine-shaft-300">
              {props.company} &#x2022; {timeAgo(props.postTime)} &#x2022;{" "}
              {props.applicant ? props.applicant.length : 0} Applicants
            </div>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          {(props.edit || !applied) && (
            <Link to={props.edit ? `/post-job/${props.id}` : `/apply-job/${props.id}`}>
              <Button color="brightSun.4" size="sm" variant="light">
                {props.closed ? "Reopen" : props.edit ? "Edit" : "Apply"}
              </Button>
            </Link>
          )}

          {!props.edit && applied && (
            <Button color="green.8" size="sm" variant="light">
              Applied
            </Button>
          )}

          {props.edit && !props.closed ? (
            <Button color="red.5" size="sm" variant="outline" onClick={handleClosed}>
              Close
            </Button>
          ) : profile.savedJobs?.includes(props.id) ? (
            <IconBookmarkFilled
              onClick={handleSavedJob}
              className="text-mine-shaft-300 cursor-pointer hover:text-amber-400"
            />
          ) : (
            <IconBookmark
              onClick={handleSavedJob}
              className="text-mine-shaft-300 cursor-pointer hover:text-amber-400"
            />
          )}
        </div>
      </div>

      <Divider my="xl" />

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-around gap-4">
        {card.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-1 min-w-[70px] text-center">
            <ActionIcon color="brightSum.4" className="!h-12 !w-12 !text-amber-400" variant="light" radius="xl">
              <item.icon className="h-4/5 w-4/5" stroke={1.5} />
            </ActionIcon>
            <div className="text-xs sm:text-sm text-mine-shaft-300">{item.name}</div>
            <div className="font-semibold text-sm sm:text-base">
              {props ? props[item.id] : "NA"}
              {item.id === "packageOffered" && <> LPA</>}
            </div>
          </div>
        ))}
      </div>

      <Divider my="xl" />

      <div className="text-xl font-semibold mb-5">Required Skills</div>
      <div className="flex flex-wrap gap-2">
        {props?.skillsRequired?.map((skill: any, index: number) => (
          <ActionIcon
            key={index}
            color="brightSum.4"
            p="xs"
            className="!h-fit !w-fit font-medium !text-sm !text-amber-400"
            variant="light"
            radius="xl"
          >
            {skill}
          </ActionIcon>
        ))}
      </div>

      <Divider my="xl" />

      <div className="text-xl font-semibold mb-5">About Company</div>
      <div className="text-mine-shaft-300 leading-relaxed text-sm sm:text-base">{props.about}</div>

      <Divider my="xl" />

      <div className="text-xl font-semibold mb-5">Job Description</div>
      <div
        className="text-mine-shaft-300 leading-relaxed text-sm sm:text-base [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 overflow-x-auto break-words"
        dangerouslySetInnerHTML={{ __html: data }}
      />
    </div>
  );
};

export default Job;
