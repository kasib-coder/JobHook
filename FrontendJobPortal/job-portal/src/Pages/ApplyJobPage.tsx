import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Divider } from '@mantine/core';
import { IconArrowNarrowLeft} from '@tabler/icons-react';
import ApplyJobComp from "@/Components/ApplyJob/ApplyJobComp";
import { useEffect, useState } from "react";
import { getJob } from "@/Services/JobService";




const ApplyJobPage = ()=>{
         const navigate = useNavigate();

         const {id} = useParams();
             const [job , setJob] = useState<any>(null);
         
             useEffect(()=>{
                 window.scrollTo(0,0);
                 getJob(id).then((res)=>{
                     setJob(res);
                 }).catch((err)=>{
                     console.log(err);
                 })
         
             },[id])
    return(
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['Roboto'] px-4 sm:px-6 pb-8 overflow-x-hidden">
               <Divider size="xs" mb="xs"/>
            <Button leftSection={<IconArrowNarrowLeft size={20}/>} onClick={()=>navigate(-1)}  
                color='brightSun.4' variant="light" my="sm" >Back</Button>
        
              <ApplyJobComp  {...job}/>
               </div>  
               
    )
}

export default ApplyJobPage;