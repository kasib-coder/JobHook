
import JobHistory from "@/Components/JobHistory/JobHistory";
import { Divider } from "@mantine/core";

const JobHistoryPage =()=>{

    return( <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] overflow-x-hidden">
         
         <Divider size="xs"/>
            <div className=' my-5 '>
           <JobHistory />
        </div>
            </div> 
    
        )
}

export default JobHistoryPage;