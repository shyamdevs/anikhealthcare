import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home/Home'
import About from '../pages/About/About'
import Teams from '../pages/team/Teams'
import Gynaecology from '../pages/gynaecology/Gynecology'
import Ivfcenter from '../pages/ifvcenter/Ivfcenter'
import LS from '../pages/ls/Ls'
import Obs from '../pages/obs/Obs'
import PediatricSpectrum from '../components/services/Specialized'
import Pediat from '../pages/Pediat/Pediat'
import ContactAppointment from '../components/contact/Contact'


export default function AppRoute() {
  return (
    <>
    
    <BrowserRouter>
        <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/about' element={<About />}/>
          <Route path='/teams' element={<Teams />}/>
          <Route path='/gynaecology' element={<Gynaecology />}/>

           <Route path='/ivfcenter' element={<Ivfcenter />}/>

            <Route path='/LS' element={<LS />}/>

             <Route path='/Obs' element={<Obs />}/>
             <Route path='/pediat' element={<Pediat/>}/>
              <Route path='/contact' element={<ContactAppointment/>}/>
          
          
          



        </Routes>
    </BrowserRouter>



    </>
  )
}
