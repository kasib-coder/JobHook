import { useNavigate, useParams } from "react-router-dom";
import { IconPaperclip } from '@tabler/icons-react';
import { Button, NumberInput, Textarea, TextInput, LoadingOverlay, FileInput } from '@mantine/core';
import { useState } from "react";
import { isNotEmpty, useForm } from '@mantine/form';
import { getBase64 } from "@/Services/Utilities";
import { applyJob } from "@/Services/JobService";
import { errorNotification, SuccessNotification } from "@/Services/NotificationService";
import { useSelector } from "react-redux";

const ApplicationForm = () => {
  const { id } = useParams();
  const user = useSelector((state: any) => state.user);
  const [preview, setPreview] = useState(false);
  const [submit, setSubmit] = useState(false);
  const navigate = useNavigate();

  const form = useForm({
    mode: 'controlled',
    validateInputOnChange: true,
    initialValues: {
      name: '',
      email: '',
      phone: '',
      website: '',
      resume: null,
      coverLetter: '',
    },
    validate: {
      name: isNotEmpty("Name is required"),
      email: isNotEmpty("Email is required"),
      phone: isNotEmpty("Phone number is required"),
      website: isNotEmpty("Website is required"),
      resume: isNotEmpty("Resume is required"),
    },
  });

  const handlePreview = () => {
    form.validate();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!form.isValid()) return;
    setPreview(!preview);
  };

  const handleSubmit = async () => {
    setSubmit(true);
    let resume: any = await getBase64(form.getValues().resume);
    let applicant = { ...form.getValues(), applicantId: user.id, resume: resume.split(',')[1] };
    applyJob(id, applicant)
      .then((res) => {
        setSubmit(false);
        SuccessNotification("Success", "Application Submitted Successfully");
        navigate("/job-history");
      })
      .catch((err) => {
        setSubmit(false);
        errorNotification("Error", err.response?.data?.errorMessage || "Failed to submit application");
      });
  };

  return (
    <div>
      <LoadingOverlay
        visible={submit}
        zIndex={1000}
        overlayProps={{ radius: 'sm', blur: 2 }}
        loaderProps={{ color: 'brightSun.4', type: 'bars' }}
      />

      <div className="text-xl font-semibold mb-5">Submit Your Application</div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2">
          <TextInput
            {...form.getInputProps("name")}
            placeholder="Enter name"
            withAsterisk
            label="Full Name"
            readOnly={preview}
            variant={preview ? "unstyled" : "default"}
            className={preview ? "text-mine-shaft-300 font-semibold" : ""}
          />

          <TextInput
            {...form.getInputProps("email")}
            placeholder="Enter email"
            withAsterisk
            label="Email"
            readOnly={preview}
            variant={preview ? "unstyled" : "default"}
            className={preview ? "text-mine-shaft-300 font-semibold" : ""}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2">
          <NumberInput
            {...form.getInputProps("phone")}
            placeholder="Enter phone number"
            withAsterisk
            label="Phone Number"
            hideControls
            min={0}
            max={9999999999}
            clampBehavior="strict"
            readOnly={preview}
            variant={preview ? "unstyled" : "default"}
            className={preview ? "text-mine-shaft-300 font-semibold" : ""}
          />

          <TextInput
            {...form.getInputProps("website")}
            placeholder="Personal Website"
            withAsterisk
            label="Enter URL"
            readOnly={preview}
            variant={preview ? "unstyled" : "default"}
            className={preview ? "text-mine-shaft-300 font-semibold" : ""}
          />
        </div>

        <FileInput
          {...form.getInputProps("resume")}
          leftSection={<IconPaperclip stroke={1.5} />}
          label="Attach your CV"
          placeholder="Your CV"
          leftSectionPointerEvents="none"
          withAsterisk
          accept="application/pdf"
          readOnly={preview}
          variant={preview ? "unstyled" : "default"}
          className={preview ? "text-mine-shaft-300 font-semibold" : ""}
        />

        <Textarea
          {...form.getInputProps("coverLetter")}
          withAsterisk
          placeholder="Type something about yourself..."
          label="Cover Letter"
          autosize
          minRows={4}
          readOnly={preview}
          variant={preview ? "unstyled" : "default"}
          className={preview ? "text-mine-shaft-300 font-semibold" : ""}
        />

        {!preview && (
          <Button color="brightSun.4" onClick={handlePreview} variant="light">
            Preview
          </Button>
        )}
        {preview && (
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 [&>*]:w-full sm:[&>*]:w-1/2">
            <Button color="brightSun.4" onClick={handlePreview} variant="outline" fullWidth>
              Edit
            </Button>
            <Button color="brightSun.4" onClick={handleSubmit} variant="filled" fullWidth>
              Submit
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationForm;
