import { formatDate } from '@/Services/Utilities';
import { IconBookmark } from '@tabler/icons-react';
const ExpCard = (props: any) => {

    return (
        <div className='flex flex-col gap-2'>

            <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-2'>
                <div className='flex gap-2 items-center min-w-0'>
                    <div className='p-2 bg-mine-shaft-800 rounded-md shrink-0'>
                        <img className='h-7' src={`/Icons/${props.company}.png`} alt="logo" />
                    </div>
                    <div className='flex flex-col min-w-0'>
                        <div className='font-semibold'>{props.title}</div>
                        <div className='text-sm text-mine-shaft-300'>{props.company} &bull;
                            {props.location}
                        </div>
                    </div>
                </div>

                <div className='text-sm text-mine-shaft-300'>
                    {formatDate(props.startDate)} - {formatDate(props.endDate)}
                </div>
            </div>

            <div className='text-sm text-mine-shaft-300 text-justify'>
                {props.description}
            </div>

        </div>
    )

}

export default ExpCard;