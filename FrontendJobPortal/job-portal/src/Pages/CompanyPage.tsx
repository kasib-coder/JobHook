import Company from "@/Components/CompanyProfile/Company";
import SimilarCompanies from "@/Components/CompanyProfile/SimilarCompanies";
import { Button } from '@mantine/core';
import { IconArrowNarrowLeft } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

const CompanyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] px-4 sm:px-6 py-4 overflow-x-hidden">
      <Button
        leftSection={<IconArrowNarrowLeft size={20} />}
        color="brightSun.4"
        my="md"
        onClick={() => navigate(-1)}
        variant="light"
      >
        Back
      </Button>

      <div className="flex flex-col lg:flex-row gap-6 justify-between">
        <Company />
        <SimilarCompanies />
      </div>
    </div>
  );
};

export default CompanyPage;
