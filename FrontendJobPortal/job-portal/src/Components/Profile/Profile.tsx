import { changeProfile } from '@/Slices/ProfileSlice';
import { Avatar, Divider, FileInput } from '@mantine/core';
import { IconEdit } from '@tabler/icons-react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import About from './About';
import Skills from './Skills';
import Info from './Info';
import Experiance from './Experience';
import Certificate from './Certificate';
import { useHover } from '@mantine/hooks';
import { Overlay } from '@mantine/core';
import { SuccessNotification } from '@/Services/NotificationService';
import { getBase64 } from '@/Services/Utilities';

const Profile = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state: any) => state.profile);
  const { hovered, ref } = useHover();

  const handleFileChange = async (image: any) => {
    let picture: any = await getBase64(image);
    let updatedProfile = { ...profile, picture: picture.split(',')[1] };
    dispatch(changeProfile(updatedProfile));
    SuccessNotification("Success", `Profile picture updated successfully`);
  };

  return (
    <div className="w-full sm:w-11/12 md:w-4/5 px-3 sm:px-6 mx-auto py-4">
      <div className="relative">
        <img className="rounded-t-2xl w-full h-36 sm:h-52 md:h-64 object-cover" src="/Profile/banner.png" alt="" />

        <div ref={ref} className="-bottom-12 sm:-bottom-16 md:-bottom-20 absolute left-3 sm:left-6 flex items-center justify-center rounded-full">
          <Avatar
            className="!w-24 !h-24 sm:!w-32 sm:!h-32 md:!w-40 md:!h-40 rounded-full border-mine-shaft-950 border-4 sm:border-8 object-cover"
            src={profile.picture ? `data:image/jpeg;base64,${profile.picture}` : "/avtar1.png"}
            alt=""
          />

          {hovered && (
            <Overlay className="!rounded-full" color="#000" backgroundOpacity={0.75} />
          )}

          {hovered && (
            <IconEdit className="absolute z-[300] !w-8 !h-8 sm:!w-12 sm:!h-12 text-white pointer-events-none" />
          )}

          <FileInput
            onChange={handleFileChange}
            className={`absolute inset-0 [&_*]:!rounded-full z-[301] [&_*]:!h-full [&_*]:!w-full [&_*]:cursor-pointer ${hovered ? 'opacity-100' : 'opacity-0'}`}
            variant="transparent"
            accept="image/png,image/jpeg"
          />
        </div>
      </div>

      <div className="px-3 mt-14 sm:mt-20 md:mt-24">
        <Info />
      </div>

      <Divider size="xs" my="xl" mx={3} />
      <About />
      <Divider size="xs" my="xl" mx={3} />
      <Skills />
      <Divider size="xs" my="xl" mx={3} />
      <Experiance />
      <Divider size="xs" my="xl" mx={3} />
      <Certificate />
    </div>
  );
};

export default Profile;
