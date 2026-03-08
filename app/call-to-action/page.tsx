import { Button } from "@/components/ui/button";

export default function CallToAction(){

   const message = encodeURIComponent(
    "Hi Magan, I’d like to work with you"
  );

    return(
        <div className="w-full flex flex-col items-center justify-center h-138 bg-[#0667EF]">

            <div className="sm:w-full py-32 text-white w-[342px] flex flex-col items-center">
        <h1 className="sm:text-6xl text-2xl mb-5 relative font-bold z-20 text-center">
        Ready to Start Your Next
        <br />
        Development?
      </h1>
      <p className="text-center mt-2 text-sm sm:text-lg  relative z-20">
        Contact us today for a complimentary initial consultation
        <br/>
         and detailed quote for your project.
      </p>

      <div className="sm:flex items-center justify-center block mt-8">
        <a
            href={`https://wa.me/8600581048?text=${message}`}
            target="_blank"
            rel="noopener noreferrer">
        <Button variant={"outline"}  className="px-8 py-5 cursor-pointer sm:mb-0 mb-5 bg-white text-black sm:mr-5 mr-0 text-xl ">Book Now</Button>
        </a>

      <h6 className="text-xl font-bold ">+19 (860) 058-1048</h6>
      </div>
      
        </div>
        </div>
    )
}
