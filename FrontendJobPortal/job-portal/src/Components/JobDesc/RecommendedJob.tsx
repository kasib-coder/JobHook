import { jobList } from "@/Data/JobsData";
import JobCard from "@/Components/FindJobs/JobCard";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllJobs } from "@/Services/JobService";

const RecommendedJob = ()=>{

    const {id} = useParams();

    const [jobList,setJobList] = useState<any>([{}]);
         useEffect(()=>{
            getAllJobs().then((res)=>{
                setJobList(res);
            }).catch((err)=>{
                console.log(err);
            })
         },[])
         
 return (<div className="w-full lg:w-1/3 xl:w-1/4 shrink-0">
        <div className="text-xl font-semibold mb-5">Recommended Jobs </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {jobList?.map((job:any,index:number)=> index <6 && id != job.id && <JobCard key={index} {...job} />)}
        </div>
    </div>
 )
}

export default RecommendedJob;