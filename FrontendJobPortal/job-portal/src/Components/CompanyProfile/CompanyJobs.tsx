import { jobList } from "@/Data/JobsData";
import JobCard from "@/Components/FindJobs/JobCard";

const CompanyJobs = ()=>{
    return(
    <div className='mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6' >
        {
            jobList.map((job,index)=><JobCard key={index} {...job}/>)
        }
        </div>

    )
}
export default CompanyJobs;
