import { IconCalendarMonth, IconHeart, IconMapPin } from '@tabler/icons-react';
import { Avatar, Button, Divider, Modal, Text } from '@mantine/core';
import { Link, useParams } from "react-router-dom";
import { useDisclosure } from '@mantine/hooks';
import { useEffect, useState, useRef } from 'react';
import { DateInput, TimeInput } from '@mantine/dates';
import { getProfile } from '@/Services/ProfileService';
import { changeAppStatus } from '@/Services/JobService';
import { errorNotification, SuccessNotification } from '@/Services/NotificationService';
import { formatInterviewTime, openBase64PDF } from '@/Services/Utilities';

const TalentCard = (props: any) => {
  const { id } = useParams();
  const [opened, { open, close }] = useDisclosure(false);
  const [app, { open: openApp, close: closeApp }] = useDisclosure(false);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<any>(null);
  const ref = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<any>({});

  useEffect(() => {
    if (props.applicantId) {
      getProfile(props.applicantId)
        .then((res) => {
          setProfile(res);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      setProfile(props);
    }
  }, [props]);

  const handleOffer = (status: string) => {
    let interview: any = { id, applicantId: profile?.id, applicationStatus: status };

    if (status === "INTERVIEWING") {
      let [hours, minutes] = (time || "00:00").split(":").map(Number);
      const scheduleDate = new Date(date || new Date());
      scheduleDate.setHours(hours, minutes, 0, 0);
      interview = { ...interview, interviewTime: scheduleDate };
    }

    changeAppStatus(interview)
      .then((res: any) => {
        if (status === "INTERVIEWING") SuccessNotification("Interview Scheduled", "Interview Scheduled Successfully");
        else if (status === "OFFERED") SuccessNotification("Offered", "Job Offered Successfully");
        else SuccessNotification("Rejected", "Application Rejected Successfully");
        window.location.reload();
      })
      .catch((err: any) => {
        console.log(err);
        errorNotification("Error", err.response?.data?.errorMessage || "An error occurred");
      });
  };

  return (
    <div className="bg-mine-shaft-900 p-4 w-full flex flex-col justify-between gap-3 rounded-xl hover:shadow-[0_0_10px_1px] hover:shadow-amber-400 transition-all duration-300">
      <div className="flex justify-between gap-2">
        <div className="flex gap-2 items-center min-w-0">
          <div className="p-2 bg-mine-shaft-800 rounded-full shrink-0">
            <Avatar
              size="lg"
              src={profile?.picture ? `data:image/jpeg;base64,${profile?.picture}` : "/avtar1.png"}
              alt="logo"
            />
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-lg break-words">{props.name}</div>
            <div className="text-sm text-mine-shaft-300">
              {profile?.jobTitle} &#x2022; {profile?.company}
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <IconHeart className="text-mine-shaft-300 cursor-pointer" />
        </div>
      </div>
      <div className="flex gap-2 flex-wrap">
        {profile?.skills?.map(
          (skill: any, index: any) =>
            index < 4 && (
              <div
                key={index}
                className="flex gap-2 py-1 px-2 bg-mine-shaft-800 text-amber-400 rounded-lg text-xs"
              >
                {skill}
              </div>
            )
        )}
      </div>

      <div>
        <Text className="!text-xs text-justify !text-mine-shaft-300" lineClamp={3}>
          {profile?.about}
        </Text>
      </div>

      <Divider size="xs" color="mineShaft.7" />

      {props.invited ? (
        <div className="flex gap-1 text-mine-shaft-200 text-sm items-center">
          <IconCalendarMonth stroke={1.5} /> Interview : {formatInterviewTime(props.interviewTime)}
        </div>
      ) : (
        <div className="flex justify-between">
          <div className="text-mine-shaft-200">
            Exp: {props.totalExp ? props.totalExp : 1} Years
          </div>
          <div className="flex gap-1 text-xs text-mine-shaft-400 items-center">
            <IconMapPin className="h-5 w-5" stroke={1.5} /> {profile?.location}
          </div>
        </div>
      )}

      <Divider size="xs" color="mineShaft.7" />

      <div className="flex [&>*]:w-1/2 [&>*]:p-1">
        {!props.invited && (
          <>
            <Link to={`/talent-profile/${profile?.id}`}>
              <Button color="brightSun.4" variant="outline" fullWidth>
                Profile
              </Button>
            </Link>

            <div>
              {props.posted ? (
                <Button onClick={open} color="brightSun.4" variant="light" fullWidth>
                  Schedule
                </Button>
              ) : (
                <Button color="brightSun.4" variant="light" fullWidth>
                  Message
                </Button>
              )}
            </div>
          </>
        )}

        {props.invited && (
          <>
            <div>
              <Button onClick={() => handleOffer("OFFERED")} color="brightSun.4" variant="outline" fullWidth>
                Accept
              </Button>
            </div>
            <div>
              <Button onClick={() => handleOffer("REJECTED")} color="brightSun.4" variant="light" fullWidth>
                Reject
              </Button>
            </div>
          </>
        )}
      </div>

      {props.invited && (
        <Button onClick={() => openBase64PDF(props.resume)} color="brightSun.4" variant="filled" fullWidth>
          View Application
        </Button>
      )}

      <Modal opened={opened} onClose={close} title="Schedule Interview" centered>
        <div className="flex flex-col gap-4">
          <DateInput
            value={date}
            minDate={new Date()}
            onChange={setDate}
            label="Date"
            placeholder="Enter Date"
          />
          <TimeInput
            label="Time"
            ref={ref}
            value={time}
            onChange={(event) => setTime(event.currentTarget.value)}
          />
          <Button onClick={() => handleOffer("INTERVIEWING")} color="brightSun.4" variant="light" fullWidth>
            Schedule
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default TalentCard;
