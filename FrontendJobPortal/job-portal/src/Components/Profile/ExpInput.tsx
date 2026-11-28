import fields from "@/Data/Profile";
import { SuccessNotification } from "@/Services/NotificationService";
import { changeProfile } from "@/Slices/ProfileSlice";
import { Button, Checkbox, Textarea } from '@mantine/core';
import { MonthPickerInput } from '@mantine/dates';
import { isNotEmpty, useForm } from '@mantine/form';
import { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import SelectInput from "./SelectInput";


const ExpInput =(props:any)=>{
    const dispatch = useDispatch();
    const select = fields;
    const profile = useSelector((state:any)=>state.profile);
    

    const form = useForm({
         mode:'controlled',        
        validateInputOnChange:true,
        initialValues:{
            title:'',
            company:'',
            location:'',
            description:'',
            startDate:new Date(),
            endDate:new Date(),
            working:false,
        },
        validate:{
            title:isNotEmpty("Title is required"),
            company:isNotEmpty("company is required"),
            location:isNotEmpty("Loction is required"),
            description:isNotEmpty("description is required")
        }

    })

    useEffect(()=>{
            if(!props.add) form.setValues({ title:props.title, company:props.company, location:props.location,
                description:props.description,startDate:new Date(props.startDate), 
                endDate:new Date(props.endDate), working:props.working
                
            });
        },[])

    const handleSave =()=>{

        form.validate();
        if(!form.isValid())return;

        let exp = [...profile.experiences];
       if (props.add) {
      exp.push(form.getValues());
      exp[exp.length - 1].startDate = new Date(exp[exp.length - 1].startDate).toISOString();
      exp[exp.length - 1].endDate = exp[exp.length - 1].working
        ? null
        : new Date(exp[exp.length - 1].endDate).toISOString();
    } else {
      exp[props.index] = form.getValues();
      exp[props.index].startDate = new Date(exp[props.index].startDate).toISOString();
      exp[props.index].endDate = exp[props.index].working
        ? null
        : new Date(exp[props.index].endDate).toISOString();
    } 

        let updatedProfile = {...profile, experiences: exp};
        props.setEdit(false);
        dispatch(changeProfile(updatedProfile));
        SuccessNotification("Success",`experiences ${props.add ?"Added":"Updated"} Succesfully` );    
                        
    }

    return (
        <div className="flex flex-col gap-3">
            <div className="text-lg font-semibold">{props.add?"Add":"Edit"} Experience</div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2 ">
                 <SelectInput form={form} name="title"  {...select[0]}/>
                <SelectInput form={form} name="company" {...select[1]}/>
            </div>
            <SelectInput form = {form} name="location" {...select[2]}/>
        <Textarea withAsterisk {...form.getInputProps('description')} label="Summary"
          autosize minRows={3} placeholder='Enter Summary'  />

            {/* onChange={(event) => setDesc(event.currentTarget.value)} */}

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2 ">

             <MonthPickerInput withAsterisk  label="Start date" {...form.getInputProps('startDate')}
              placeholder="Pick date" 
             maxDate={form.getValues().endDate|| undefined} />
    
    {/* disabled={form.getValues().working}  */}

             <MonthPickerInput disabled={form.getValues().working}  withAsterisk 
             {...form.getInputProps('endDate')}
             label="End date" placeholder="Pick date"  
             minDate={form.getValues().startDate|| undefined} maxDate={new Date()}/>

            </div>
                <Checkbox autoContrast label=" currently working here" 
                checked={form.getValues().working}
                onChange={(event)=>form.setFieldValue("working",event.currentTarget.checked)} 
                />
                
                 

            <div className='flex gap-5'>
                <Button onClick={handleSave} color='green.8' variant="light">Save</Button>
                <Button color='red.8' variant="light" onClick={()=>props.setEdit(false)} >Cancel</Button>
            </div>
        </div>
    )
}

export default ExpInput;