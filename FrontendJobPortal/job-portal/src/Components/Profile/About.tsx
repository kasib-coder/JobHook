import {IconBriefcase, IconCheck, IconDeviceFloppy, IconMapPin, IconPencil, IconPlus, IconX} from '@tabler/icons-react';
import { ActionIcon, Button, Divider, TagsInput, Textarea} from '@mantine/core';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SuccessNotification } from '@/Services/NotificationService';
import { changeProfile } from '@/Slices/ProfileSlice';



const About =()=>{
      const dispatch =useDispatch();       
     const profile = useSelector((state:any)=>state.profile);
     const [about , setAbout] = useState("");
    const [edit ,setEdit] = useState(false);
    
           const handleClick =()=>{
            if(!edit){
              setEdit(true);
              setAbout(profile.about);
            }else setEdit(false);
           }

           const handleSave= ()=>{
                  setEdit(false);
                  let updatedProfile ={...profile, about:about};
                  dispatch(changeProfile(updatedProfile));
                  SuccessNotification("Success"," About  Updated Succesfully");    
            

           }

    return (
        <div className='px-3'>
                <div className='text-xl sm:text-2xl font-semibold mb-3 flex justify-between items-center'>
                  About<div>

             {  edit &&<ActionIcon variant="subtle" size="lg" color='green.8' onClick={handleSave} >
            {edit?<IconCheck className='h-4/5 w-4/5' />:<IconPencil className='h-4/5 w-4/5'/>}
             </ActionIcon>}

               <ActionIcon variant="subtle" size="lg" color={edit ? 'red.8' :'brightSun.4'} onClick={handleClick} >
               {edit?<IconX className='h-4/5 w-4/5' />:<IconPencil className='h-4/5 w-4/5'/>}
               </ActionIcon>
          </div>
              </div>

              {
                edit ?<Textarea value={about} autosize minRows={3} placeholder='Enter about yur self' 
               onChange={(event) => setAbout(event.currentTarget.value)}/>:
               <div className='text-sm text-mine-shaft-300 text-justify'>
                    {profile?.about} 
                </div>
              }

            </div>


    )
 }

 export default About;