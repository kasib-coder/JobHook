import { IconAnchor} from '@tabler/icons-react';

import SignUp from '@/Components/SignUpLogin/SignUp';
import Login from '@/Components/SignUpLogin/Login';
import { useLocation } from "react-router-dom";
import { Button } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IconArrowNarrowLeft } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

const SignUpPage =()=>{
    const location = useLocation();
    const navigate = useNavigate();
    const isSignup = location.pathname === '/signup';
    const isDesktop = useMediaQuery(
        '(min-width: 1024px)',
        typeof window !== 'undefined' ? window.innerWidth >= 1024 : false,
        { getInitialValueInEffect: false }
    );

    return (
        <div className="min-h-screen bg-mine-shaft-950 font-['poppins'] overflow-x-hidden relative">

        <Button size='sm' leftSection={<IconArrowNarrowLeft size={20}/>} 
        color='brightSun.4' my="md" onClick={()=>navigate("/")} variant="light"
        className='!absolute left-4 sm:left-5 top-1 z-20' >Home</Button>

            {!isDesktop ? (
                /* Mobile & Tablet Layout */
                <div className="flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-8">
                    <div className="flex gap-2 items-center text-amber-400 mb-5">
                        <IconAnchor className="h-9 w-9 sm:h-10 sm:w-10" stroke={2.5} />
                        <div className="text-3xl sm:text-4xl font-semibold">JobHook</div>
                    </div>
                    <div className="w-full max-w-md bg-mine-shaft-900 rounded-2xl p-5 sm:p-7 shadow-lg border border-mine-shaft-800 relative">
                        {isSignup ? <SignUp/> : <Login/>}
                    </div>
                </div>
            ) : (
                /* Desktop Layout - sliding animation */
                <div className={`flex w-[100vw] h-[100vh] [&>*]:flex-shrink-0 transition-all ease-in-out duration-1000 
                 ${isSignup ? '-translate-x-1/2' : 'translate-x-0'}`}>
                    <Login/>
                    <div className={`w-1/2 h-full transition-all ease-in-out duration-1000
                    ${isSignup ? "rounded-r-[160px] xl:rounded-r-[200px]" : "rounded-l-[160px] xl:rounded-l-[200px]"} bg-mine-shaft-900 flex items-center
                    gap-5 justify-center flex-col px-6`}>
                        <div className="flex gap-2 items-center text-amber-400">
                            <IconAnchor className="h-14 w-14 xl:h-16 xl:w-16" stroke={2.5} />
                            <div className="text-5xl xl:text-6xl font-semibold">JobHook</div>
                        </div>
                        <div className='text-xl xl:text-2xl text-mine-shaft-200 font-semibold text-center'>Find the made for you job</div>
                    </div>
                   <SignUp/>
                </div>
            )}

        </div>
    )
}

export default SignUpPage;