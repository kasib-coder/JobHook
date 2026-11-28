import { Divider } from '@mantine/core';
import { useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Footer from "@/Components/Footer/Footer";
import Header from "@/Components/Header/Header";
import ApplyJobPage from "./ApplyJobPage";
import CompanyPage from "./CompanyPage";
import FindJobsPage from "./FindJobsPage";
import FindTalentPage from "./FindTalentPage";
import HomePage from "./HomePage";
import JobHistoryPage from "./JobHistoryPage";
import JobPage from "./JobPage";
import PostedJobPage from "./PostedJobPage";
import PostJobPage from "./PostJobPage";
import ProfilePage from "./ProfilePage";
import SignUpPage from "./SignUpPage";
import TalentProfilePage from "./TalentProfilePage";
import ProtectedRoute from '@/Services/ProtectedRoute';
import PublicRoute from '@/Services/PublicRoute';




const AppRoutes =()=>{

      const user = useSelector((state:any)=>state.user);

      return(
          <BrowserRouter>
          <div className='relative'>
          <Header/>
          <Divider  size="xs" mx="md" />
    
          <Routes>
    
            <Route path='/find-jobs' element={<FindJobsPage/>}/>
              <Route path='/find-talent' element={<FindTalentPage/>}/>
              <Route path='/company/:name' element={<CompanyPage/>}/>

              <Route path='/posted-job/:id' element={<ProtectedRoute allowedRoles={['EMPLOYER']}>
                <PostedJobPage/></ProtectedRoute>}/>

              <Route path='/job-history' element={<ProtectedRoute allowedRoles={['APPLICANT']}>
                <JobHistoryPage/></ProtectedRoute>}/>

              <Route path='/jobs/:id' element={<JobPage/>}/>
              <Route path='/apply-job/:id' element={<ApplyJobPage/>}/>

              <Route path='/post-job/:id' element={<ProtectedRoute allowedRoles={['EMPLOYER']}><PostJobPage/>
              </ProtectedRoute>}/>
              
              <Route path='/signup' element={<PublicRoute><SignUpPage/></PublicRoute>}/>

              <Route path='/login' element={<SignUpPage/>}/>
              <Route path='/profile' element={<ProfilePage/>}/>
              <Route path='/talent-profile/:id' element={<TalentProfilePage/>}/>
            <Route  path='*' element={<HomePage />}/>
    
          </Routes>
          <Footer/>
          </div>
          </BrowserRouter>
      )
}

export default AppRoutes;