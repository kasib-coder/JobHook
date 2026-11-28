import { IconBriefcase, IconCheck, IconDeviceFloppy, IconMapPin, IconPencil, IconPlus, IconX } from '@tabler/icons-react';
import { ActionIcon, Button, Divider, TagsInput, Textarea } from '@mantine/core';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SuccessNotification } from '@/Services/NotificationService';
import { changeProfile } from '@/Slices/ProfileSlice';



const Skills = () => {

  const dispatch = useDispatch();
  const profile = useSelector((state: any) => state.profile);
  const [skills, setSkills] = useState<string[]>([]);
  const [edit, setEdit] = useState(false);

  const handleClick = () => {
    if (!edit) {
      setEdit(true);
      setSkills(profile.skills);
    } else setEdit(false);
  }

  const handleSave = () => {
    setEdit(false);
    let updatedProfile = { ...profile, skills: skills };
    dispatch(changeProfile(updatedProfile));
    SuccessNotification("Success", "Skills Updated Succesfully");


  }
  return (

    <div className='px-3'>
      <div className='text-xl sm:text-2xl font-semibold mb-3 flex justify-between items-center'>
        Skills  <div>

          {edit && <ActionIcon variant="subtle" size="lg" color='green.8' onClick={handleSave} >
            {edit ? <IconCheck className='h-4/5 w-4/5' /> : <IconPencil className='h-4/5 w-4/5' />}
          </ActionIcon>}

          <ActionIcon variant="subtle" size="lg" color={edit ? 'red.8' : 'brightSun.4'} onClick={handleClick} >
            {edit ? <IconX className='h-4/5 w-4/5' /> : <IconPencil className='h-4/5 w-4/5' />}
          </ActionIcon>
        </div>
      </div>

      {
        edit ? <TagsInput placeholder="Add skills" value={skills} onChange={setSkills}
          splitChars={[',', ' ', '|']} /> :

          <div className='flex flex-wrap gap-2'>
            {
              profile?.skills?.map((skill: any, index: number) => <div key={index}
                className='bg-amber-300 text-sm font-medium bg-opacity-15 rounded-3xl
        text-amber-400 px-3 py-1 '>{skill}</div>)
            }
          </div>
      }

    </div>

  )
}

export default Skills;