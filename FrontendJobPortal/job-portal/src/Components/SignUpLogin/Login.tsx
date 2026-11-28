import { loginValidation } from "@/Services/FormValidation";
// import { loginUser } from "@/Services/UserService";
import { LoadingOverlay,Anchor, Button, Checkbox, PasswordInput, TextInput } from "@mantine/core";
import { AtIcon, LockIcon } from '@phosphor-icons/react';
import { useState } from 'react';
import {Link, useNavigate} from "react-router-dom"
import { notifications } from '@mantine/notifications';
import { IconCheck, IconX } from '@tabler/icons-react';
import { useDisclosure } from '@mantine/hooks';
import ResetPassword from "./ResetPassword";
import { useDispatch } from "react-redux";
import { errorNotification, SuccessNotification } from "@/Services/NotificationService";
import { setUser } from "@/Slices/UserSlice";
import { loginUser } from "@/Services/AuthService";
import { setJwt } from "@/Slices/JwtSlice";
import { jwtDecode } from 'jwt-decode';


const form ={

      email:"",
      password:""
      
}


const Login =()=>{

          const [loading, setLoading] = useState(false);
          const dispatch = useDispatch();
          const [data, setData] = useState<{[key:string]:string}>(form);
          const [formError , setFormError]=useState<{[key:string]:string}>(form);
          const [opened, { open, close }] = useDisclosure(false);
          const navigate = useNavigate();
  
            const handleChange =(event:any)=>{
               setFormError({...formError,[event.target.name]:""});
              setData({...data ,[event.target.name]:event.target.value})
            }
  
            const handleSubmit=()=>{
             
              let valid = true,newFormError:{[key:string]:string}={};
              for(let key in data){
                
                newFormError[key]=loginValidation(key,data[key]);
                if(newFormError[key]) valid=false;
                }
                setFormError(newFormError);
                if(valid){
                  
                setLoading(true);
                loginUser(data).then((res)=>{
                console.log(res);
                SuccessNotification("Login Successful", "Redirecting to home page....");
                  dispatch(setJwt(res.jwt));
                  const decoded = jwtDecode(res.jwt);
                  dispatch(setUser({...decoded,email:decoded.sub}));
                  
                 setTimeout(()=>{
                  setLoading(false);
                  
                  
                 navigate("/");
                  },4000)

              }).catch((err) => {
                setLoading(false);
                 console.log(err);
                  errorNotification("Login Failed",err.response.data.errorMessage);
    });
};
}


    return ( <>

          <LoadingOverlay
          visible={loading}
          zIndex={1000}
          overlayProps={{ radius: 'sm', blur: 2 }}
          loaderProps={{ color: 'brightSun.4', type: 'bars' }}
        />
    
    
    <div className="w-full lg:w-1/2 px-0 sm:px-4 lg:px-14 xl:px-20 flex flex-col justify-center gap-3">
                  <div className="text-xl sm:text-2xl font-semibold ">Login</div>
            
                   <TextInput  leftSection={<AtIcon size={16} />}label=" Email" value={data.email} 
                   placeholder="Your email" withAsterisk onChange={handleChange} name="email"
                   error={formError.email}/>
    
                   <PasswordInput leftSection={<LockIcon size={18} />  }withAsterisk value={data.password}
                      label="Password" placeholder="Password" onChange={handleChange} name="password"
                      error={formError.password}/>
        
                      <Button loading={loading} onClick={handleSubmit} variant="filled" autoContrast>Login</Button>
                    
                    <div className="mx-auto">
                    Don't Have an account?<span  className="text-amber-400 hover:underline cursor-pointer"
                    onClick={()=>{navigate("/signup"); setFormError(form); setData(form)}}>
                    SignUp</span>
                  </div>

                  <div onClick={open}  
                  className="text-amber-400 hover:underline cursor-pointer text-center">
                    Forget Password
                  </div>
            </div>

            <ResetPassword opened={opened} close={close}/> 
            </>
       
    )
}

export default Login;