import fields from "@/Data/Profile";
import { useState } from "react";
import { IconBriefcase, IconCheck, IconDeviceFloppy, IconMapPin, IconPencil, IconPlus, IconX } from '@tabler/icons-react';
import { ActionIcon, Button, Divider, TagsInput, Textarea, NumberInput } from '@mantine/core';
import SelectInput from './SelectInput';
import { isEmail, useForm } from '@mantine/form';
import { useDispatch, useSelector } from "react-redux";
import { changeProfile } from "@/Slices/ProfileSlice";
import { SuccessNotification } from "@/Services/NotificationService";

const Info = () => {
  const select = fields;
  const dispatch = useDispatch();
  const user = useSelector((state: any) => state.user);
  const profile = useSelector((state: any) => state.profile);
  const [edit, setEdit] = useState(false);

  const handleClick = () => {
    if (!edit) {
      setEdit(true);
      form.setValues({
        jobTitle: profile.jobTitle, company: profile.company, location: profile.location,
        totalExp: profile.totalExp
      });
    } else setEdit(false);


  }

  const form = useForm({
    mode: 'controlled',
    validateInputOnChange: true,
    initialValues: {
      jobTitle: '',
      company: '',
      location: '',
      totalExp: 1
    }
  });

  const handleSave = () => {
    setEdit(false);
    let updatedProfile = { ...profile, ...form.getValues() };
    dispatch(changeProfile(updatedProfile));
    SuccessNotification("Success", "Profile Updated Succesfully");

  }

  return (<>
    <div className='text-2xl sm:text-3xl font-semibold flex justify-between items-center flex-wrap gap-2'>{user.name} <div className='flex gap-1'>

      {edit && <ActionIcon variant="subtle" size="lg" color='green.8' onClick={handleSave} >
        {edit ? <IconCheck className='h-4/5 w-4/5' /> : <IconPencil className='h-4/5 w-4/5' />}
      </ActionIcon>}

      <ActionIcon variant="subtle" size="lg" color={edit ? 'red.8' : 'brightSun.4'} onClick={handleClick} >
        {edit ? <IconX className='h-4/5 w-4/5' /> : <IconPencil className='h-4/5 w-4/5' />}
      </ActionIcon>
    </div>
    </div>

    {
      edit ? <div className="flex flex-col gap-4 mt-2"><div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2 ">
        <SelectInput form={form} name="jobTitle"  {...select[0]} />
        <SelectInput form={form} name="company"  {...select[1]} />
      </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2 ">
          <SelectInput form={form} name="location" {...select[2]} />
          <NumberInput label="Experience" hideControls clampBehavior="strict"
            min={1} withAsterisk
            max={50}
            {...form.getInputProps('totalExp')} />
        </div>
      </div> : <>
        <div className='text-lg sm:text-xl flex flex-wrap items-center gap-1.5 mt-1'><IconBriefcase className='h-5 w-5 shrink-0' stroke={1.5} />
          <span>{profile.jobTitle} &bull; {profile.company}</span></div>

        <div className='flex gap-1.5 text-base sm:text-lg text-mine-shaft-400 items-center mt-1'>
          <IconMapPin className='h-5 w-5 shrink-0' stroke={1.5} /><span>{profile.location}</span>
        </div>

        <div className='flex gap-1.5 text-base sm:text-lg text-mine-shaft-400 items-center mt-1'>
          <IconBriefcase className='h-5 w-5 shrink-0' stroke={1.5} /><span>Experience: {profile.totalExp} years</span>
        </div>

      </>

    }
  </>

  )
}

export default Info;