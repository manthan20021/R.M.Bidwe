
import Hero from "./hero/page";
import About from "./about/page";
import Sarvisess from "./srvises/page";
import Clients from "./clients/page";
import CallToAction from "./call-to-action/page";
import Footer from "./footer/app";
import ScrollReveal from "@/components/ScrollAnimetion";


export default function Home() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-black ">
      <div className="sm:w-360 w-97.5">
      {/* hero */}
      <ScrollReveal>
      <Hero/>
      </ScrollReveal>
      

      {/* about */}
       <ScrollReveal>
      <About/>
       </ScrollReveal>

      {/* srvisess */}
      <ScrollReveal>
      <Sarvisess/>
      </ScrollReveal>

      {/* testimonials */}
      <ScrollReveal>
      <Clients/>
      </ScrollReveal>

      {/* CTA section */}
      <ScrollReveal>
      <CallToAction/>
      </ScrollReveal>
      
      {/* footer */}
      <ScrollReveal>
      <Footer/>
      </ScrollReveal>
      </div>
     </div>
  );
}
