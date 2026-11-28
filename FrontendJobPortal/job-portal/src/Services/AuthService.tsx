import axios from "axios";
const base_url = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/auth/`


const loginUser= async(login:any)=>{
    return axios.post(`${base_url}login`,login)
    .then(res =>res.data)
    .catch(error =>{throw error;});
}

const navigateToLogin =(navigate:any) =>{

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate("/login");
}

export {loginUser ,navigateToLogin};