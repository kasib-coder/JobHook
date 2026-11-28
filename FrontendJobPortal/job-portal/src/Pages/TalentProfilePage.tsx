import { Button } from '@mantine/core';
import { Link, useNavigate } from "react-router-dom";
import { IconArrowNarrowLeft } from '@tabler/icons-react';
import Profile from '../Components/TalentProfile/Profile';
import { profile } from "../Data/TalentData"
import RecommendTalent from '@/Components/TalentProfile/RecommendTalent';
import { useEffect, useState } from 'react';
import { getAllProfiles } from '@/Services/ProfileService';


const TalentProfilePage = () => {

    const navigate = useNavigate();
    const [talents, setTalents] = useState<any[]>([]);

    useEffect(() => {
        getAllProfiles().then((res) => {
            setTalents(res);
        }).catch((err) => {
            console.log(err);
        })
    }, [])
    return (
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] px-4 sm:px-6 py-4 overflow-x-hidden">


            <Button onClick={() => navigate(-1)} leftSection={<IconArrowNarrowLeft size={20} />}
                color='brightSun.4' variant="light" my="sm" >Back</Button>


            <div className='flex flex-col lg:flex-row gap-5'>
                <Profile />
                <RecommendTalent talents={talents} />
            </div>
        </div>
    )
}

export default TalentProfilePage;