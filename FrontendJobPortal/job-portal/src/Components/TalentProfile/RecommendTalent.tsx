 import { talents } from "@/Data/TalentData";
import TalentCard from "@/Components/FindTalent/TalentCard";
import { useParams } from "react-router-dom";

const RecommendTalent = (props:any)=>{

           const {id} = useParams();
    return (<div className="w-full lg:w-1/3 shrink-0">
        <div className="text-xl font-semibold mb-5">Recommended Talent </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {props?.talents?.map((talent:any,index:any)=> index <4 && id!=talent.id  &&
             <TalentCard key={index} {...talent} />)}
        </div>
    </div>

    )
}

export default RecommendTalent;