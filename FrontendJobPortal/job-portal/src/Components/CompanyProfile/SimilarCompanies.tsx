import { similar } from "@/Data/Company";
import { talents } from "@/Data/TalentData";
import TalentCard from "@/Components/FindTalent/TalentCard";
import CompanyCard from "./CompanyCard";

const SimilarCompanies =()=>{

    return (<div className="w-full lg:w-1/4">
            <div className="text-xl font-semibold mb-5">Similar Companies </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {similar.map((company,index)=> <CompanyCard key={index} {...company} />)}
            </div>
        </div>
        )
}

export default SimilarCompanies;