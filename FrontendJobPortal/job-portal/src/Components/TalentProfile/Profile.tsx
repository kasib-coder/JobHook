import {IconBriefcase, IconMapPin} from '@tabler/icons-react';
import { Button, Divider} from '@mantine/core';
import ExpCard from './ExpCard';
import CertiCard from './CertiCard';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProfile } from '@/Services/ProfileService';


const Profile =()=>{

          const {id} = useParams();
          const [profile,setProfile]= useState<any>({})

          useEffect(()=>{
            window.scrollTo(0,0);
            getProfile(id).then((res)=>{
                setProfile(res);

            }).catch((err)=>{
                console.log(err);
            })
          },[id])
    return(
        <div className="w-full lg:w-2/3 px-0 sm:px-3">
           <div className="relative">
        <img
          className="rounded-t-2xl h-36 sm:h-48 w-full object-cover"
          src="/Profile/banner.png"
          alt="banner"
           />
        <img
          className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full -bottom-12 sm:-bottom-16 md:-bottom-20 absolute left-3 sm:left-6 border-mine-shaft-950 border-4 sm:border-8 object-cover bg-mine-shaft-900"
          src={profile.picture ?`data:image/jpeg;base64,${profile.picture}`:"/avtar1.png"}
          alt="avatar"
        />
      </div>

              <div className="px-2 sm:px-3 mt-14 sm:mt-20 md:mt-24">
                  <div className="text-2xl sm:text-3xl font-semibold flex flex-wrap items-center justify-between gap-2">
                   <div>{profile?.name}</div>
                   <Button color="brightSun.4" variant="light">
                    Message
                        </Button>
                </div>

                <div className='text-lg sm:text-xl flex flex-wrap items-center gap-1.5 mt-1'><IconBriefcase className='h-5 w-5 shrink-0' stroke={1.5}/> 
                    <span>{profile?.jobTitle} &bull; {profile?.company}</span></div>

             <div className='flex gap-1.5 text-base sm:text-lg text-mine-shaft-400 items-center mt-1'>
              <IconMapPin className='h-5 w-5 shrink-0' stroke={1.5}/><span>{profile?.location}</span>
              </div>

              <div className='flex gap-1.5 text-base sm:text-lg text-mine-shaft-400 items-center mt-1'>
              <IconBriefcase className='h-5 w-5 shrink-0' stroke={1.5}/><span>Experirence : {profile?.totalExp} Years</span>
              </div>
           </div>
            <Divider  size="xs" my="xl" mx={3} />

            <div className='px-3'>
                <div className='text-2xl font-semibold mb-3'>About</div>
                <div className='text-sm text-mine-shaft-300 text-justify'>
                    {profile?.about}
                </div>
            </div>

            <Divider  size="xs" my="xl" mx={3} />

             <div className='px-3'>
             <div className='text-2xl font-semibold mb-3'>Skills</div>
                <div className='flex flex-wrap gap-2'>
                    {
                        profile?.skills?.map((skill:any ,index:any)=><div key={index} 
                        className='bg-amber-300 text-sm font-medium bg-opacity-15 rounded-3xl
                  text-amber-400 px-3 py-1 '>{skill}</div>)
                    }
              </div>
            </div>

            <Divider  size="xs" my="xl" mx={3} />
             <div className='px-3'>                
             <div className='text-2xl font-semibold mb-5'>Experirence</div>
             <div className='flex flex-col gap-8'>
                 {
                profile?.experiences?.map((exp:any, index:any)=>
                <ExpCard key={index} {...exp}/>
                )
               }
             </div>   
            </div>

               <Divider  size="xs" my="xl" mx={3} />
             <div className='px-3'>
             <div className='text-2xl font-semibold mb-5'>Certification</div>
             <div className='flex flex-col gap-8'>
                 {
                profile?.certifications?.map((certi:any, index:any)=>
                <CertiCard key={index} {...certi}/>
                )}
             </div>     
            </div>

            </div>
            
        
        

    )
}

export default Profile;