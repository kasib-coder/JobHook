import { Button, Divider} from '@mantine/core';
import ExpInput from './ExpInput';
import { useState } from 'react';
import { formatDate } from '@/Services/Utilities';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '@/Slices/ProfileSlice';
import { SuccessNotification } from '@/Services/NotificationService';


const ExpCard = (props:any)=>{
    const dispatch = useDispatch();
    const [edit ,setEdit] = useState(false);
    const profile = useSelector((state:any)=>state.profile);
    const handleDelete =()=>{
        let exp = [...profile.experiences];
        exp.splice(props.index,1);
        let updatedProfile={...profile,experiences:exp};
        dispatch(changeProfile(updatedProfile));
        SuccessNotification("scuccess", "Experience Deleted Succesfully");
    }
    return(
       !edit?
        <div className='flex flex-col gap-2'>

            <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-2'>
              <div className='flex gap-2 items-center min-w-0'> 
                <div className='p-2 bg-mine-shaft-800 rounded-md shrink-0'>
                    <img className='h-7' src={`/Icons/${props.company}.png`} alt="logo"/>
                </div>
                <div className='flex flex-col min-w-0'>
                    <div className='font-semibold'>{props.title}</div>
                    <div className='text-sm text-mine-shaft-300'>{props.company} &bull; 
                        {props.location}
                    </div>
                </div>
              </div>
    
                <div className='text-sm text-mine-shaft-300'>
                    {formatDate(props.startDate)} - {props.working ?"Present":formatDate(props.endDate)}
                </div>
          </div>
          
          <div className='text-sm text-mine-shaft-300 text-justify'>
             {props.description}
          </div>

          {
          props.edit && <div className='flex gap-5'>
              <Button onClick={()=>setEdit(true)} color='brightSun.4' variant="outline">Edit</Button>
              <Button color='red.8' variant="light" onClick={handleDelete}>Delete</Button>
          </div>
           }

        </div>:<ExpInput {...props} setEdit ={setEdit}/>
    )

}

export default ExpCard;