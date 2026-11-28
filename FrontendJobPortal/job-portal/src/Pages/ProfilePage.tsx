import Profile from '@/Components/Profile/Profile';
import { Divider } from '@mantine/core';
import { profile } from '../Data/TalentData'

const ProfilePage =()=>{
    return(<div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] overflow-x-hidden">
        <Divider mx="md" mb="xl"/>
        <Profile />

    </div>

    )
}

export default ProfilePage;