import { Modal, Button, TextInput, PinInput, PasswordInput } from '@mantine/core';
import { useState } from 'react';
import { AtIcon, LockIcon } from '@phosphor-icons/react';
import { changePass, sendOtp, verifyOtp } from '@/Services/UserService';
import { signUpValidation } from '@/Services/FormValidation';
import { errorNotification, SuccessNotification } from '@/Services/NotificationService';
import { useInterval } from '@mantine/hooks';


const ResetPassword =(props:any)=>{
         const [email ,setEmail] = useState("");
         const [ password , setPassword] = useState("");
         const [passErr, setPassErr] = useState("");
         const [otpSent , setOtpSent] = useState(false);
         const [otpSending , setOtpSending] = useState(false);
         const [verified , setVerified] = useState(false); 
         const [resendLoader , setResendLoader] = useState(false);
         const [seconds, setSeconds] = useState(60);

  const interval = useInterval(() =>{

     if(seconds === 0){
      setResendLoader(false);
      setSeconds(60);
      interval.stop();

     }else setSeconds((s) => s - 1)}, 1000);


  

     const handleSendOtp =()=>{
          setOtpSending(true);
       sendOtp(email).then((res)=>{
        console.log(res);
        SuccessNotification("OTP Sent Succesfully ","Enter OTP to reset ");
        setOtpSent(true);
        setOtpSending(false);
        setResendLoader(true);
        interval.start();

       }).catch((err)=>{
        console.log(err);
        setOtpSending(false);
        errorNotification("OTP sending Failed",err.response.data.errorMessage); 

       })
     }

     const handleVerifyOtp=(otp:string)=>{
         verifyOtp(email,otp).then((res)=>{
          console.log(res)
          SuccessNotification("OTP Verified ","Enter new Password")
          setVerified(true);

         }).catch((err)=>{
          console.log(err);
          errorNotification("OTP Verification Failed",err.response.data.errorMessage);
         })
     }

     const resendOtp=()=>{

      if(resendLoader) return ;
       handleSendOtp();
     }

     const changeEmail =()=>{
       setOtpSent(false);
       setResendLoader(false);
       setSeconds(60);
       setVerified(false);
       interval.stop();

     }

     const handleResetPassword =()=>{
         changePass(email,password).then((res)=>{
          console.log(res);
          SuccessNotification("Password Change","Login with new password");
          props.close();
         }).catch((err)=>{
          console.log(err);
          errorNotification("Password reset Failed",err.response.data.errorMessage);
         });
     }

    return <>
    
    <Modal opened={props.opened} onClose={props.close} title="Reset Password" centered>
        <div className='flex flex-col gap-5'>
            <TextInput size='md' leftSection={<AtIcon size={16} />} label="Email" value={email} 
             placeholder="Your email" withAsterisk onChange={(e)=>setEmail(e.target.value)} name="email"
             rightSection={<Button onClick={handleSendOtp} variant="filled" autoContrast
             className='mr-1' size='xs' disabled={email==="" || otpSent} loading={otpSending && !otpSent}>
                Send OTP</Button>}
              rightSectionWidth={95} />
                {
                    otpSent && <PinInput length={6} className="mx-auto [&_input]:!w-9 [&_input]:!h-9 sm:[&_input]:!w-11 sm:[&_input]:!h-11" size='sm' gap="xs" type="number"
                    onComplete={handleVerifyOtp}/>
                }

                {
                  otpSent && !verified &&

                <div className=' flex gap-2'>
                    <Button onClick={resendOtp} variant="light" color="brightSun.4" fullWidth
                     autoContrast loading={otpSending}>
                     {resendLoader?seconds:"Resend"}</Button>

                  <Button onClick={changeEmail} variant="filled" fullWidth 
                  autoContrast >
                     Change Email</Button>
              </div>
        
                }

                {
                  verified && <PasswordInput leftSection={<LockIcon size={18} />  }withAsterisk value={password}
                  label="Password" placeholder="Password" onChange={(e)=>{setPassword(e.target.value);
                   setPassErr(signUpValidation("password", e.target.value))}} name="password"
                  error={passErr}/>
                }

                {
                  verified && <Button onClick={handleResetPassword} variant='filled'  autoContrast >
                   Change Password
                   </Button>
                }


        </div>
      </Modal>

    </>
}

export default ResetPassword;