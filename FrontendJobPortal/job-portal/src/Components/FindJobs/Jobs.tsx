import { useEffect, useState } from 'react';
import JobCard from './JobCard';
import Sort from './Sort';
import { getAllJobs } from '@/Services/JobService';
import { useDispatch, useSelector } from 'react-redux';
import { resetFilter } from '@/Slices/FilterSlices';
import { resetSort } from '@/Slices/SortSlice';

const Jobs = () => {
  const [jobList, setJobList] = useState<any>([]);
  const filter = useSelector((state: any) => state.filter);
  const sort = useSelector((state: any) => state.sort);
  const [filteredJobs, setFilteredJobs] = useState<any>([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(resetFilter());
    dispatch(resetSort());
    getAllJobs()
      .then((res) => {
        setJobList(res.filter((job: any) => job.jobStatus === "ACTIVE"));
      })
      .catch((err) => {
        console.log("Error fetching jobs:", err);
      });
  }, []);

  useEffect(() => {
    if (sort === "Most Recent") {
      setJobList([...jobList].sort((a: any, b: any) => new Date(b.postTime).getTime() - new Date(a.postTime).getTime()));
    } else if (sort === "Salary:Low to High") {
      setJobList([...jobList].sort((a: any, b: any) => a.packageOffered - b.packageOffered));
    } else if (sort === "Salary:High to Low") {
      setJobList([...jobList].sort((a: any, b: any) => b.packageOffered - a.packageOffered));
    }
  }, [sort]);

  useEffect(() => {
    let filtered = jobList;

    if (filter["Job Title"] && filter["Job Title"].length > 0) {
      filtered = filtered.filter((job: any) =>
        filter["Job Title"]?.some((x: any) =>
          job.jobTitle?.toLowerCase().includes(x.toLowerCase())
        )
      );
    }

    if (filter.Location && filter.Location.length > 0) {
      filtered = filtered.filter((job: any) =>
        filter.Location?.some((x: any) =>
          job.location.toLowerCase().includes(x.toLowerCase())
        )
      );
    }

    if (filter.Experience && filter.Experience.length > 0) {
      filtered = filtered.filter((job: any) =>
        filter.Experience?.some((x: any) =>
          job.experience?.toLowerCase().includes(x.toLowerCase())
        )
      );
    }

    if (filter["Job Type"] && filter["Job Type"].length > 0) {
      filtered = filtered.filter((job: any) =>
        filter["Job Type"]?.some((x: any) =>
          job.jobType?.toLowerCase().includes(x.toLowerCase())
        )
      );
    }

    if (filter.salary && filter.salary.length > 0) {
      filtered = filtered.filter(
        (jobs: any) =>
          filter.salary[0] <= jobs.packageOffered &&
          jobs.packageOffered <= filter.salary[1]
      );
    }

    setFilteredJobs(filtered);
  }, [filter, jobList]);

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="text-xl sm:text-2xl font-semibold">Recommended Jobs</div>
        <div>
          <Sort sort="job" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filteredJobs.map((job: any, index: any) => (
          <JobCard key={index} {...job} />
        ))}
      </div>
    </div>
  );
};

export default Jobs;
