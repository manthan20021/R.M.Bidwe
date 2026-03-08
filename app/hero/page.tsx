import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";

export default function Hero(){

    const message = encodeURIComponent(
    "Hi Magan, I’d like to work with you"
  );

    return(
        <div className="w-full h-auto sm:bg-[url('/hero.png')] bg-[url('/heroM.png')] rounded-b-2xl bg-no-repeat sm:bg-cover ">
            
        <div className="sm:px-28 sm:py-36 px-8 py-16 relative sm:block flex flex-col items-center justify-around ">

        <div className="absolute  left-0 top-0 bottom-0 w-full  bg-gradient-to-r from-black via-black/30  to-transparent z-0 pointer-events-none"></div>


            <h1 className="sm:text-6xl text-4xl font-bold text-white h-35 sm:h-55 sm:w-158.75  sm:leading-18 relative z-10">R.M.Bidwe Land 
                <br />
           <span>
            Surveying & Consultancy
            </span></h1>
            <p className="sm:w-180.25 w-full sm:h-24 text-white sm:text-[20px] text-[10px]  z-100 relative ">R.M. Bidwe surveying solutions designed to ensure accuracy, efficiency, and trust.
                Supporting builders, developers, and landowners with reliable site data.</p>

                 <a
            href={`https://wa.me/8600581048?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            >               
                    <Button className="z-100 cursor-pointer relative sm:w-28 sm:mt-0 mt-5  w-80 ">Book Now</Button>
                    </a> 

                    <a href="./about"> 
                <Button className="sm:ml-7 cursor-pointer text-black bg-gray-200 z-100 sm:w-28 w-80 sm:mt-0 mt-5 relative">About Me</Button>
                </a>
                

                <div className="sm:w-[568px] w-full sm:h-20 py-2 mt-8 text-white border-t-[0.1] relative border-gray-500 z-100  flex items-center">
                    <div>
                        <h2 className="text-2xl font-bold">15+</h2>
                        <p className="text-[14px]">Years Experience</p>
                    </div>

                    <div className="ml-8">
                        <h2 className="text-2xl font-bold">500+</h2>
                        <p className="text-[14px]">Completed Projects</p>
                    </div>

                    <div className="ml-8">
                        <h2 className="text-2xl font-bold">99%</h2>
                        <p className="text-[14px]">Accuracy Rate</p>
                    </div>
                </div>
        </div>
        </div>
    )
}