import { signUpValidation } from "@/Services/FormValidation";
import { registerUser } from "@/Services/UserService";
import { Anchor, Button, Checkbox, LoadingOverlay, PasswordInput, TextInput } from "@mantine/core";
import { Radio } from '@mantine/core';
import { AtIcon, LockIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom"
import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from '@tabler/icons-react';
import { errorNotification, SuccessNotification } from "@/Services/NotificationService";



const form = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  accountType: "APPLICANT"
}

const SignUp = () => {


  const [data, setData] = useState<{ [key: string]: string }>(form);
  const [formError, setFormError] = useState<{ [key: string]: string }>(form);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (event: any) => {
    if (typeof (event) == "string") {
      setData({ ...data, accountType: event });
      return;

    }
    let name = event.target.name,
      value = event.target.value;
    setData({ ...data, [name]: value });
    setFormError({ ...formError, [name]: signUpValidation(name, value) })

    if (name === "password" && data.confirmPassword !== "") {
      let err = "";
      if (data.confirmPassword !== value) err = "password do not match .";

      setFormError({ ...formError, [name]: signUpValidation(name, value), confirmPassword: err });

    }

    if (name === "confirmPassword") {
      if (data.password !== value)
        setFormError({ ...formError, [name]: "password do not match ." });
      else setFormError({ ...formError, confirmPassword: "" });
    }

  }

  const handleSubmit = () => {

    let valid = true, newFormError: { [key: string]: string } = {};
    for (let key in data) {
      if (key === "accountType") continue;
      if (key !== "confirmPassword") newFormError[key] = signUpValidation(key, data[key]);
      else if (data[key] !== data["password"]) newFormError[key] = "Passwords do not match";
      if (newFormError[key]) valid = false;
    }
    setFormError(newFormError);

    if (valid === true) {
      setLoading(true);
      registerUser(data).then((res) => {
        console.log(res);
        setData(form);
        SuccessNotification("Registered Successfully", "Redirecting to login page...")
        setTimeout(() => {
          setLoading(false);
          navigate("/login");
        }, 4000)

      }).catch((err) => {
        setLoading(false);
        console.log(err);
        errorNotification("Registration Failed", err.response.data.errorMessage);
      });
    };
  }


  return (<>

    <LoadingOverlay
      visible={loading}
      zIndex={1000}
      className="lg:translate-x-1/2"
      overlayProps={{ radius: 'sm', blur: 2 }}
      loaderProps={{ color: 'brightSun.4', type: 'bars' }}
    />

    <div className="w-full lg:w-1/2 px-0 sm:px-4 lg:px-14 xl:px-20 flex flex-col justify-center gap-3">
      <div className="text-xl sm:text-2xl font-semibold ">Create Account</div>

      <TextInput value={data.name} placeholder="Your Name" name="name" error={formError.name}
        label="Full Name" withAsterisk onChange={handleChange} />

      <TextInput value={data.email} leftSection={<AtIcon size={16} />} label=" Email" error={formError.email}
        placeholder="Your email" withAsterisk onChange={handleChange} name="email" />

      <PasswordInput value={data.password} leftSection={<LockIcon size={18} />} withAsterisk
        label="Password" placeholder="Password" onChange={handleChange} name="password" error={formError.password} />

      <PasswordInput value={data.confirmPassword} leftSection={<LockIcon size={18} />} withAsterisk
        label=" Confirm Password" placeholder=" Confirm Password" onChange={handleChange}
        name="confirmPassword" error={formError.confirmPassword} />

      <Radio.Group
        value={data.accountType} label="You are?" withAsterisk
        onChange={handleChange}
      >

        <div className="mt-2 w-full flex flex-col min-[380px]:flex-row gap-2 sm:gap-4">
          <Radio className="py-2.5 sm:py-3.5 px-3 sm:px-5 border border-mine-shaft-800 rounded-lg 
                 has-[:checked]:border-amber-400 hover:bg-mine-shaft-900 
                 has-[:checked]:bg-amber-400/5 flex-1"
            autoContrast value="APPLICANT" label="Applicant" />

          <Radio className="py-2.5 sm:py-3.5 px-3 sm:px-5 border border-mine-shaft-800 rounded-lg 
                 has-[:checked]:border-amber-400 hover:bg-mine-shaft-900 
                 has-[:checked]:bg-amber-400/5 flex-1"
            autoContrast value="EMPLOYER" label="Employer" />
        </div>
      </Radio.Group>

      <Checkbox label={<>I Accept {' '}<Anchor>terms & condition </Anchor></>} autoContrast />

      <Button onClick={handleSubmit} loading={loading}
        variant="filled" autoContrast>Sign Up</Button>

      <div className="mx-auto">
        Have an account?<span className="text-amber-400 hover:underline cursor-pointer"
          onClick={() => { navigate("/login"); setFormError(form); setData(form) }}>
          Login</span>
      </div>

    </div>
  </>)

};

export default SignUp;