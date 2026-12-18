import React from "react";



// import Cinter from "../../components/out/Cinter"
import Navbar from "../../Layout/Navbar";
import Slider from "../../components/slider/Slider";
import Abhoutus from "../../components/out/Abhoutus"
import Team from "../../components/out/Team"
import Process from "../../components/main/Process"
import Footer from "../../Layout/Footer"
// import Healthcare from "../../components/out/Healthcare";
import Wel from "../../components/out/Wel";
import Gunjan from "../../components/out/Gunjan";
// import IvfTreatment from "../../components/services/Ivf";
// import GynaecologySection from "../../components/services/Gynaecology";
// import Obstetrics from "../../components/services/Obstetrics";
// import LaparoscopicSurgeries from "../../components/services/Laparoscopic";
// import SurgicalPathway from "../../components/services/Surgeries";
// import Pediatrics from "../../components/services/Pediatrics";
// import PediatricSpectrum from "../../components/services/Specialized";
import EnquiryModal from "./EnquiryPopup";
import Treatments from "../../components/Treatments/Treatments";
import FertilityReasons from "../../components/FertilityReasons/FertilityReasons ";
import FertilityServices from "../../components/FertilityServices/FertilityServices";
import FrequentlyAskedQuestions from "../../components/Questions/Questions";
function Home() {
    return(
        <>

 <Navbar />
<EnquiryModal/>
    
    <Slider/>

<Wel/>

   
<Abhoutus/>
{/* <Cinter/> */}
<Gunjan/>
<Team/>


 <Process/>

<Treatments/>
<FertilityReasons/>
<FertilityServices/>
<FrequentlyAskedQuestions/>
  <Footer/>

  
    



        </>
    )
}
export default Home