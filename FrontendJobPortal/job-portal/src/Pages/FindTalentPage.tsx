import SearchBar from '@/Components/FindTalent/SearchBar';
import Talents from '@/Components/FindTalent/Talents';
import { Divider } from '@mantine/core';




const FindTalentPage = ()=>{
    return(
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['Roboto'] overflow-x-hidden">
                    
                   <SearchBar/>
                   <Divider  size="xs" mx="md" />
                   <Talents/>
               </div>  
    )
}

export default FindTalentPage;