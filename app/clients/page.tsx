import TestimonialCard from "@/components/ClintCard";

export default function Clients(){

    const testimonials = [
  {
    name: "Rahul Sharma",
    image: "/aboutM.png",
    rating: 5,
    review: "Great service!"
  },
  {
    name: "Priya Patel",
    image: "/aboutM.png",
    rating: 4,
    review: "Very professional team."
  },

  {
    name: "Priya Patel",
    image: "/aboutM.png",
    rating: 4,
    review: "Very professional team."
  },

  {
    name: "Priya Patel",
    image: "/aboutM.png",
    rating: 4,
    review: "Very professional team."
  },
]

    return(
        <div className="mt-20  flex flex-col items-center justify-center sm:py-20">
            <div className="sm:w-full w-[342px]  flex flex-col items-center">
        <h1 className="sm:text-4xl text-2xl relative font-bold z-20 text-center">
        What Our Clients Say
      </h1>
      <p className="text-center mt-2 text-sm sm:text-lg  relative z-20">
Trust is earned through consistent accuracy and reliability. 
<br/>
See why leading developers choose us.</p>
        </div>

         <div className="sm:w-full w-[342px]   sm:mt-20 mt-10 sm:grid flex flex-col items-center justify-between sm:grid-cols-4  sm:gap-20 ">

            {
                testimonials.map((data, index)=>{
                    return<TestimonialCard key={index}
        name={data.name}
        image={data.image}  
        rating={data.rating}
        review={data.review}
      />
                })
            }
    </div>
        </div>
    )
}