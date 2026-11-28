import { useEffect, useState } from 'react';
import Sort from '../FindJobs/Sort';
import TalentCard from './TalentCard';
import { getAllProfiles } from '@/Services/ProfileService';
import { useDispatch, useSelector } from 'react-redux';
import { resetFilter } from '@/Slices/FilterSlices';

const Talents = () => {
  const dispatch = useDispatch();
  const [talents, setTalents] = useState<any>([]);
  const filter = useSelector((state: any) => state.filter);
  const sort = useSelector((state: any) => state.sort);
  const [filteredTalents, setFilteredTalents] = useState<any>([]);

  useEffect(() => {
    dispatch(resetFilter());
    getAllProfiles()
      .then((res) => {
        setTalents(res);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    if (sort === "Experience:Low to High") {
      setTalents([...talents].sort((a: any, b: any) => a.totalExp - b.totalExp));
    } else if (sort === "Experience:High to Low") {
      setTalents([...talents].sort((a: any, b: any) => b.totalExp - a.totalExp));
    }
  }, [sort]);

  useEffect(() => {
    let filterTalent = talents;

    if (filter.name) {
      filterTalent = filterTalent.filter((talent: any) =>
        talent.name.toLowerCase().includes(filter.name.toLowerCase())
      );
    }

    if (filter["Job Title"] && filter["Job Title"].length > 0) {
      filterTalent = filterTalent.filter((talent: any) =>
        filter["Job Title"]?.some((x: any) =>
          talent.jobTitle?.toLowerCase().includes(x.toLowerCase())
        )
      );
    }

    if (filter.Location && filter.Location.length > 0) {
      filterTalent = filterTalent.filter((talent: any) =>
        filter.Location?.some((x: any) =>
          talent.location?.toLowerCase().includes(x.toLowerCase())
        )
      );
    }

    if (filter.Skills && filter.Skills.length > 0) {
      filterTalent = filterTalent.filter((talent: any) =>
        filter.Skills?.some((x: any) =>
          talent.skills?.some((s: any) => s.toLowerCase().includes(x.toLowerCase()))
        )
      );
    }

    if (filter.exp && filter.exp.length > 0) {
      filterTalent = filterTalent.filter(
        (talent: any) => filter.exp[0] <= talent.totalExp && talent.totalExp <= filter.exp[1]
      );
    }

    setFilteredTalents(filterTalent);
  }, [filter, talents]);

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="text-xl sm:text-2xl font-semibold">Talents</div>
        <div>
          <Sort />
        </div>
      </div>
      <div className="mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {filteredTalents?.length ? (
          filteredTalents.map((talent: any, index: any) => (
            <TalentCard key={index} {...talent} />
          ))
        ) : (
          <div className="text-xl sm:text-2xl font-medium text-mine-shaft-300">No Talents Found</div>
        )}
      </div>
    </div>
  );
};

export default Talents;
