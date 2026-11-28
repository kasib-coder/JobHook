import Job from "@/Components/JobDesc/Job";
import RecommendedJob from "@/Components/JobDesc/RecommendedJob";
import { getJob } from "@/Services/JobService";
import { Button } from '@mantine/core';
import { IconArrowNarrowLeft } from '@tabler/icons-react';
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const JobPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState<any>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    getJob(id)
      .then((res) => {
        setJob(res);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] px-4 sm:px-6 py-4 overflow-x-hidden">
      <Link className="my-4 inline-block" to="/find-jobs">
        <Button leftSection={<IconArrowNarrowLeft size={20} />} color="brightSun.4" variant="light">
          Back
        </Button>
      </Link>

      <div className="flex flex-col lg:flex-row gap-6 justify-between">
        <Job {...job} />
        <RecommendedJob />
      </div>
    </div>
  );
};

export default JobPage;
