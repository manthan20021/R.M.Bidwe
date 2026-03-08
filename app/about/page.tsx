import { Button } from "@/components/ui/button";
import { BadgeCheck } from "lucide-react";
import Image from "next/image";

export default function About(){
    const message = encodeURIComponent(
    "Hi Manthan, tell me more about you"
  );
    return(
        <div className="flex flex-col sm:flex-row justify-between items-center w-full py-12 ">

            <h6 className="text-18 sm:hidden block font-bold text-[#8607E0]">ABOUT</h6>
            <h5 className="sm:text-4xl sm:font-bold text-2xl font-semibold mb-3 sm:hidden block ">Meet Magan Bidwe (Surveyor)</h5>
            {/* img section */}
            <Image
            width={456}
            height={684}
            alt="woner img"
            src="/aboutimg.png"
            className="sm:mx-32 sm:my-32 sm:block hidden sm:w-114 sm:h-171 w-72 h-48 rounded-2xl "
            />

            {/* mobil img */}

            <Image
            width={288}
            height={192}
            alt="woner img"
            src="/aboutM.png"
            className="w-72 h-48 rounded-2xl sm:hidden block "
            />

            {/* text section */}

            <div className="sm:py-[281px] sm:w-full w-85.5 sm:block flex flex-col mt-1.5 text-center sm:text-left">
                <h5 className="sm:text-4xl sm:font-bold text-2xl font-semibold mb-3 text-black sm:block hidden ">Meet Magan Bidwe (Surveyor)</h5>
                <div className="h-2 rounded-2xl w-25 bg-[#8607E0] mb-5 hidden sm:block "></div>
                <p className="sm:text-[18px] text-[12px] text-gray-500 mb-4">
                    With over 15 years of hands-on experience in the field, James has led Precision Surveying to become a benchmark of excellence in the industry. His background in civil engineering 
                    and high-end mapping ensures that every project is handled with technical rigor.
                    </p>
                    <div className="w-full sm:flex flex-col sm:flex-row items-center mb-10 hidden  ">
                        <div className="sm:mr-8">
                            <h6 className="text-[16px] font-bold flex"> <BadgeCheck color="#8607E0" /> <span className="sm:ml-2">Licensed Professional</span></h6>
                            <p className="text-[14px] font-thin h-10 w-52">Fully accredited and bonded for state-level projects.</p>
                        </div>

                        <div>
                            <h6 className="text-[16px] font-bold flex"> <BadgeCheck color="#8607E0" /> <span className="sm:ml-2">Advanced Technology</span></h6>
                            <p className="text-[14px] font-thin h-10 w-57">Using latest GPS, LiDAR, and robotic total stations.</p>
                        </div>
                    </div>

                    
          <a
            href={`https://wa.me/8600581048?text=${message}`}
            target="_blank"
            rel="noopener noreferrer">
                    <Button className="text-xl cursor-pointer text-black px-12 py-6 border-2 border-[#8607E0] " variant="outline" >Reed More</Button>
                    </a>
            </div>
        </div>
    )
}