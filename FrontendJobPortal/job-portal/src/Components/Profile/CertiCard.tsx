import { formatDate } from '@/Services/Utilities';
import { ActionIcon} from '@mantine/core';
import { IconPencil, IconTrash} from '@tabler/icons-react';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '@/Slices/ProfileSlice';
import { SuccessNotification } from '@/Services/NotificationService';
import { useState } from 'react';


const CertiCard = (props:any)=>{
   const dispatch = useDispatch();
    const [edit ,setEdit] = useState(false);
    const profile = useSelector((state:any)=>state.profile);

    const handleDelete =()=>{
        let certis = [...profile.certifications];
        certis.splice(props.index,1);
        let updatedProfile={...profile,certifications: certis};
        dispatch(changeProfile(updatedProfile));
        SuccessNotification("scuccess", "Certificate Deleted Succesfully");
    }


    return(      <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-2'>
              <div className='flex gap-2 items-center min-w-0'> 
                <div className='p-2 bg-mine-shaft-800 rounded-md shrink-0'>
                    <img className='h-7' src={`/Icons/${props.issuer}.png`} alt="logo"/>
                </div>
                <div className='flex flex-col min-w-0'>
                    <div className='font-semibold'>{props.name}</div>
                    <div className="text-sm text-mine-shaft-300">{props.issuer}</div>
                </div>
              </div>
    
               <div className="flex items-center justify-between sm:justify-end gap-2">

                <div className="flex flex-col items-start sm:items-end">
                    <div className='text-sm text-mine-shaft-300'>{formatDate(props.issueDate)}</div>
                    <div className='text-sm text-mine-shaft-300'>ID : {props.certificateId}</div>
                </div>

                {props.edit &&<ActionIcon variant="subtle" size="lg"  color='red.8'
                   onClick={handleDelete}  >
                    <IconTrash className='h-4/5 w-4/5' stroke={1.5}/>
                </ActionIcon>}
               
               </div>

                
          </div>
    )

}
export default CertiCard;