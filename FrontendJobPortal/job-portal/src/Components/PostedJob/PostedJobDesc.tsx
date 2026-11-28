import { talents } from '@/Data/TalentData';
import TalentCard from '@/Components/FindTalent/TalentCard';
import Job from '@/Components/JobDesc/Job';
import JobDesc from '@/Components/JobDesc/Job';
import { Badge, Tabs } from '@mantine/core';
import { useEffect, useState } from 'react';


const PostedJobDesc = (props: any) => {

    const [tab, setTab] = useState("overview");
    const [arr, setArr] = useState<any>([])

    const handleTabChange = (value: any) => {
        setTab(value);
        if (value == "applicants") {
            setArr(props.applicant?.filter((x: any) => x.applicationStatus == "APPLIED"))
        } else if (value == "invited") {
            setArr(props.applicant?.filter((x: any) => x.applicationStatus == "INTERVIEWING"))
        } else if (value == "offered") {
            setArr(props.applicant?.filter((x: any) => x.applicationStatus == "OFFERED"))
        } else if (value == "rejected") {
            setArr(props.applicant?.filter((x: any) => x.applicationStatus == "REJECTED"))
        }

    }

    useEffect(() => {
        handleTabChange("overview");
    }, [props])

    return (<div className='mt-5 w-full lg:w-3/4 px-0 lg:px-5 overflow-x-hidden'>
        {props.jobTitle ? <><div className="text-xl sm:text-2xl font-semibold my-4 mb-1 flex flex-wrap items-center gap-2">{props.jobTitle}
            <Badge variant="light" ml="sm" size="sm" color="brightSun.4">{props.jobStatus}</Badge>
        </div>

            <div className='font-medium text-mine-shaft-300 mb-5'>
                {props.location}
            </div>

            <div>

            </div>
            <Tabs variant="outline" radius="lg" value={tab} onChange={handleTabChange}>
                <Tabs.List className="[&_button]:!text-xs sm:[&_button]:!text-base [&_button]:!px-2.5 sm:[&_button]:!px-4 font-semibold mb-5 flex-wrap
            [&_button[data-active='true']]:text-amber-400">

                    <Tabs.Tab value="overview">Overview</Tabs.Tab>
                    <Tabs.Tab value="applicants">Applicants</Tabs.Tab>
                    <Tabs.Tab value="invited">Invited</Tabs.Tab>
                    <Tabs.Tab value="offered">Offered</Tabs.Tab>
                    <Tabs.Tab value="rejected">Rejected</Tabs.Tab>

                </Tabs.List>

                <Tabs.Panel value="overview" className='[&>div]:w-full' >
                    <Job edit={true} {...props} closed={props.jobStatus == "CLOSED"} />
                </Tabs.Panel>
                <Tabs.Panel value="applicants">
                    <div className='mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6' >
                        {

                            arr?.length ? arr.map((talent: any, index: any) => <TalentCard key={index} {...talent} posted={true} />)
                                : <div className='text-2xl font-semibold'>No Applicants </div>
                        }

                    </div>
                </Tabs.Panel>

                <Tabs.Panel value="invited">
                    <div className='mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6' >
                        {

                            arr?.length ? arr.map((talent: any, index: any) => <TalentCard key={index} {...talent} invited={true} />)
                                : <div className='text-2xl font-semibold'>No Invited Candidates </div>
                        }

                    </div>
                </Tabs.Panel>

                <Tabs.Panel value="offered">
                    <div className='mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6' >
                        {

                            arr?.length ? arr.map((talent: any, index: any) => <TalentCard key={index} {...talent} offered={true} />)
                                : <div className='text-2xl font-semibold'>No Offered Candidates </div>
                        }

                    </div>
                </Tabs.Panel>

                <Tabs.Panel value="rejected">
                    <div className='mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6' >
                        {

                            arr?.length ? arr.map((talent: any, index: any) => <TalentCard key={index} {...talent} rejected={true} />)
                                : <div className='text-2xl font-semibold'>No Rejected Candidates </div>
                        }

                    </div>
                </Tabs.Panel>
            </Tabs>
        </> : <div className='text-xl sm:text-2xl font-medium flex justify-center items-center min-h-[30vh] lg:min-h-[70vh]'>
            No Job Selected</div>}
    </div>
    )
}

export default PostedJobDesc;