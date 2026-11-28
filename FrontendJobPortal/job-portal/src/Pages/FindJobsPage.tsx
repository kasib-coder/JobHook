import SearchBar from "@/Components/FindJobs/SearchBar";
import { Divider } from '@mantine/core';
import Jobs from '@/Components/FindJobs/Jobs'


const FindJobsPage = ()=>{
    return (
          <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] overflow-x-hidden">
             
            <SearchBar/>
            <Divider  size="xs" mx="md" />
            <Jobs/>
        </div>    
    )
}
export default FindJobsPage;