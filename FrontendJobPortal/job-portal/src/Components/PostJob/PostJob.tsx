import SelectInput from "./SelectInput";
import { TagsInput, Button, NumberInput, Textarea } from '@mantine/core';
import TextEditor from "./TextEditor";
import { content, fields } from '@/Data/PostJob';
import { useForm } from '@mantine/form';
import { errorNotification, SuccessNotification } from "@/Services/NotificationService";
import { getJob, postJob } from "@/Services/JobService";
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

const PostJob = () => {
  const { id } = useParams();
  const [editorData, setEditorData] = useState(content);
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();
  const select = fields;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id !== "0") {
      getJob(id)
        .then((res) => {
          form.setValues(res);
          setEditorData(res.description);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      form.reset();
      setEditorData(content);
    }
  }, [id]);

  const form = useForm({
    mode: 'controlled',
    validateInputOnChange: true,
    initialValues: {
      jobTitle: '',
      company: '',
      experience: '',
      jobType: '',
      location: '',
      packageOffered: '',
      skillsRequired: [],
      about: '',
      description: '',
    },
    validate: {
      jobTitle: (val) => (!val ? "Job Title is required" : null),
      company: (val) => (!val ? "Company is required" : null),
      experience: (val) => (!val ? "Experience is required" : null),
      jobType: (val) => (!val ? "Job Type is required" : null),
      location: (val) => (!val ? "Location is required" : null),
      packageOffered: (val) => (!val ? "Salary is required" : null),
      skillsRequired: (val) => (!val || val.length === 0 ? "Skills are required" : null),
      about: (val) => (!val ? "About is required" : null),
    },
  });

  const handlePost = () => {
    form.validate();
    if (!form.isValid()) return;
    postJob({ ...form.getValues(), id, postedBy: user.id, jobStatus: "ACTIVE" })
      .then((res: any) => {
        SuccessNotification("Success", "Job Posted Successfully");
        navigate(`/posted-job/${res.id}`);
      })
      .catch((err: any) => {
        console.log(err);
        errorNotification("Error", err.response?.data?.errorMessage || "An error occurred");
      });
  };

  const handleDraft = () => {
    postJob({ ...form.getValues(), id, postedBy: user.id, jobStatus: "DRAFT" })
      .then((res: any) => {
        SuccessNotification("Success", "Job Drafted Successfully");
        navigate(`/posted-job/${res.id}`);
      })
      .catch((err: any) => {
        console.log(err);
        errorNotification("Error", err.response?.data?.errorMessage || "An error occurred");
      });
  };

  return (
    <div className="w-full sm:w-11/12 md:w-4/5 px-4 sm:px-0 mx-auto py-6">
      <div className="text-2xl sm:text-3xl font-semibold my-4 mb-5">Post a Job</div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2">
          <SelectInput form={form} name="jobTitle" {...select[0]} />
          <SelectInput form={form} name="company" {...select[1]} />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2">
          <SelectInput form={form} name="experience" {...select[2]} />
          <SelectInput form={form} name="jobType" {...select[3]} />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2">
          <SelectInput form={form} name="location" {...select[4]} />
          <NumberInput
            label="Salary"
            placeholder="Enter salary"
            hideControls
            min={1}
            max={300}
            withAsterisk
            clampBehavior="strict"
            {...form.getInputProps('packageOffered')}
          />
        </div>

        <TagsInput
          label="Skills"
          placeholder="Enter skills"
          clearable
          acceptValueOnBlur
          splitChars={[',', ' ', '|']}
          withAsterisk
          {...form.getInputProps('skillsRequired')}
        />

        <Textarea
          withAsterisk
          {...form.getInputProps('about')}
          label="About"
          autosize
          minRows={3}
          placeholder="Enter about job..."
        />

        <div className="[&_button[data-active='true']]:!text-amber-400 [&_button[data-active='true']]:!bg-amber-400/20">
          <div className="text-sm font-medium mb-1">
            Job Description<span className="text-red-500">*</span>
          </div>
          <TextEditor form={form} data={editorData} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 [&>*]:w-full sm:[&>*]:w-auto">
          <Button color="brightSun.4" onClick={handlePost} variant="light">
            Publish Job
          </Button>
          <Button color="brightSun.4" onClick={handleDraft} variant="outline">
            Save as Draft
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
