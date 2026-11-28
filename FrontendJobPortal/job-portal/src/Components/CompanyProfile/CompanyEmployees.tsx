import { talents } from "@/Data/TalentData";
import TalentCard from "@/Components/FindTalent/TalentCard";

const CompanyEmployees =()=>{
    return(<div className='mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6' >
        {
            talents.map((talent,index)=> index<6 && <TalentCard  key={index} {...talent}/>)
        }
         
    </div>

    )
}

export default CompanyEmployees;