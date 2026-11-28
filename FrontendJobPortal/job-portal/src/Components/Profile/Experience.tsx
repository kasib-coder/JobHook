import { IconBriefcase, IconCheck, IconDeviceFloppy, IconMapPin, IconPencil, IconPlus, IconX } from '@tabler/icons-react';
import { ActionIcon, Button, Divider, TagsInput, Textarea } from '@mantine/core';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SuccessNotification } from '@/Services/NotificationService';
import { changeProfile } from '@/Slices/ProfileSlice';
import ExpCard from './ExpCard';
import ExpInput from './ExpInput';

const Experiance = () => {

    const profile = useSelector((state: any) => state.profile);
    const [edit, setEdit] = useState(false);
    const [addExp, setAddExp] = useState(false);

    const handleClick = () => {
        setEdit(!edit);
    }

    return (

        <div className='px-3'>

            <div className='text-xl sm:text-2xl font-semibold mb-5 flex justify-between items-center'>
                Experience <div className='flex gap-2'><ActionIcon onClick={() => setAddExp(true)}
                    variant="subtle" size="lg" color="brightSun.4">
                    <IconPlus className="h-4/5 w-4/5" />
                </ActionIcon>
                    <ActionIcon variant="subtle" size="lg" color={edit ? 'red.8' : 'brightSun.4'} onClick={handleClick}>
                        {edit ? <IconX className="h-4/5 w-4/5" /> : <IconPencil className="h-4/5 w-4/5" />}
                    </ActionIcon>
                </div></div>

            <div className='flex flex-col gap-8'>
                {
                    profile?.experiences?.map((exp: any, index: number) =>
                        <ExpCard key={index} index={index} {...exp} edit={edit} />
                    )
                }
                {addExp && <ExpInput add setEdit={setAddExp} />}
            </div>
        </div>

    )
}

export default Experiance;