import { IconBookmark, IconBookmarkFilled, IconClock } from '@tabler/icons-react';
import { Button, Divider, Text } from '@mantine/core';
import { Link } from "react-router-dom";
import { timeAgo } from '@/Services/Utilities';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '@/Slices/ProfileSlice';

const Card = (props: any) => {
  const dispatch = useDispatch();
  const profile = useSelector((state: any) => state.profile);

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

  return (
    <div className="bg-mine-shaft-900 p-4 w-full flex flex-col justify-between gap-3 rounded-xl hover:shadow-[0_0_10px_1px] hover:shadow-amber-400 transition-all duration-300">
      <div className="flex justify-between gap-2">
        <div className="flex gap-2 items-center min-w-0">
          <div className="p-2 bg-mine-shaft-800 rounded-md shrink-0">
            <img className="h-7" src={`/Icons/${props.company}.png`} alt="logo" />
          </div>
          <div className="min-w-0">
            <div className="font-semibold break-words">{props.jobTitle}</div>
            <div className="text-xs text-mine-shaft-300">
              {props.company} &#x2022; {props.applicant ? props.applicant.length : 0} Applicants
            </div>
          </div>
        </div>

        <div className="shrink-0">
          {profile.savedJobs?.includes(props.id) ? (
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
      <div className="flex flex-wrap gap-2 [&>div]:py-1 [&>div]:px-2 [&>div]:bg-mine-shaft-800 [&>div]:text-amber-400 [&>div]:rounded-lg text-xs">
        <div>{props.experience}</div>
        <div>{props.jobType}</div>
        <div>{props.location}</div>
      </div>

      <div>
        <Text className="!text-xs text-justify !text-mine-shaft-300" lineClamp={3}>
          {props.about}
        </Text>
      </div>

      <Divider size="xs" color="mineShaft.7" />

      <div className="flex justify-between items-center">
        <div className="font-semibold text-mine-shaft-200">&#8377;{props.packageOffered} LPA</div>
        <div className="flex gap-1 text-xs text-mine-shaft-400 items-center">
          <IconClock className="h-5 w-5" stroke={1.5} /> {timeAgo(props.postTime)}
        </div>
      </div>

      <Link to={`/jobs/${props.id}`}>
        <Button fullWidth color="brightSun.4" variant="outline">
          View Details
        </Button>
      </Link>
    </div>
  );
};

export default Card;
