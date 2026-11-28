import { formatDate } from "@/Services/Utilities";

const CertiCard = (props: any) => {
    return (<div className='flex flex-col sm:flex-row justify-between sm:items-center gap-2'>
        <div className='flex gap-2 items-center min-w-0'>
            <div className='p-2 bg-mine-shaft-800 rounded-md shrink-0'>
                <img className='h-7' src={`/Icons/${props.issuer}.png`} alt="logo" />
            </div>
            <div className='flex flex-col min-w-0'>
                <div className='font-semibold'>{props.name}</div>
                <div className="text-sm text-mine-shaft-300">{props.issuer}</div>
            </div>
        </div>

        <div className="flex flex-col items-start sm:items-end">
            <div className='text-sm text-mine-shaft-300'> {formatDate(props.issueDate)}</div>
            <div className='text-sm text-mine-shaft-300'>ID : {props.certificateId}</div>
        </div>
    </div>
    )

}
export default CertiCard;