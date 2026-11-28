
import fields from '@/Data/Profile';
import { Button, TextInput } from '@mantine/core';
import SelectInput from './SelectInput';
import { MonthPickerInput } from '@mantine/dates';
import { useState } from 'react';
import { isNotEmpty, useForm } from '@mantine/form';
import { useDispatch, useSelector } from 'react-redux';
import { changeProfile } from '@/Slices/ProfileSlice';
import { SuccessNotification } from '@/Services/NotificationService';


const CertiInput =(props:any)=>{
        const dispatch = useDispatch();
        const select = fields;
        const profile = useSelector((state:any)=>state.profile);
        const [issueDate, setIssueDate] = useState<Date | null>(new Date());

const form = useForm({
        mode:'controlled',        
        validateInputOnChange:true,
        initialValues:{
        name:'',
        issuer:'',
        issueDate :new Date(),
        certificateId:''
        },
        validate:{
        name:isNotEmpty("Title is required"),
        issuer:isNotEmpty("company is required"),
        issueDate:isNotEmpty("Loction is required"),
        certificateId:isNotEmpty("description is required")
        }
          
    })

       const handleSave =()=>{
          form.validate();
          if(!form.isValid())return;
          let certi = [...profile.certifications];
          certi.push(form.getValues());
          certi[certi.length-1].issueDate = new Date(certi[certi.length-1].issueDate).toISOString();
          let updatedProfile = {...profile, certifications:certi};
          props.setEdit(false);
          dispatch(changeProfile(updatedProfile));
          SuccessNotification("Success",`Certificate Added Succesfully` );

       }       
          
          
    return (
        <div className="flex flex-col gap-3">
             <div className="text-xl sm:text-2xl font-semibold ">Add Certificate</div>

             <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2 ">
                 <TextInput label="Title" withAsterisk placeholder="Enter title"
                 {...form.getInputProps("name")}  />
                 <SelectInput  {...select[1]}  form ={form} name="issuer" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2 ">
            <MonthPickerInput withAsterisk label="Issue date" {...form.getInputProps("issueDate")} 
            placeholder="Pick date" 
                maxDate={new Date()}  />

            <TextInput label="Certificate ID" withAsterisk placeholder="Enter ID"
            {...form.getInputProps("certificateId")}  />
            
            </div>

        <div className='flex gap-5'>
              <Button onClick={handleSave} color='green.8' variant="light">Save</Button>
            <Button color='red.8' variant="light" onClick={()=>props.setEdit(false)} >Cancel</Button>
        </div>

        </div>
    )
}

export default CertiInput;