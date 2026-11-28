import { ActionIcon, Divider } from '@mantine/core';
import { IconDeviceFloppy, IconPencil, IconPlus, IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import CertiCard from './CertiCard';
import CertiInput from './CertiInput';


const Certificate =()=>{

      const [edit , setEdit] = useState(false);
      const dispatch  = useDispatch();
      const [addCerti,setAddCerti] =useState(false);
      
      const profile = useSelector((state:any)=>state.profile);

      const handleClick =()=>{

        setEdit(!edit);
      }
      


    return (

        <div className='px-3'>
        
        <div className='text-xl sm:text-2xl font-semibold mb-5 flex justify-between items-center'>
        Certification <div className='flex gap-2'><ActionIcon onClick={() => setAddCerti(true)}
        variant="subtle" size="lg" color="brightSun.4">
        <IconPlus className="h-4/5 w-4/5" />
         </ActionIcon>

        <ActionIcon variant="subtle" size="lg" color={edit ? 'red.8' :'brightSun.4'} onClick={handleClick}>
        {edit ? <IconX className="h-4/5 w-4/5" /> : <IconPencil className="h-4/5 w-4/5" />}
        </ActionIcon>
        </div>
        </div>
                     
        <div className='flex flex-col gap-8'>
            {
            profile?.certifications?.map((certi:any, index:number)=>
            <CertiCard key={index} index ={index} {...certi} edit={edit}/>
            )}
            {
            addCerti && <CertiInput setEdit={setAddCerti}/>
            }
            </div>     
            </div>

    )
}

export default Certificate;