import { Compass } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link';

const Navbar = () => {

   const message = encodeURIComponent(
    "Hi Magan, I’d like to work with you"
  );

  return (
    <div className='w-full px-32 h-18.25 hidden bg-white sticky z-50 top-0  text-black sm:flex items-center justify-between'>
        <div className='flex items-center justify-between'>
            <Compass color="#921FE3" />
      <h1 className='text-xl font-semibold text-[#921FE3] ml-2 '>R.M. Bidwe</h1>
        </div>
      
      <div className='flex items-center justify-between'>
        <ul className='flex w-80 items-center justify-between mr-5'>

           <Link href="/"> 
            <li>Home</li>
            </Link>

          <Link href="/srvises"> 
            <li>Service</li>
            </Link>

            <Link href="/about">
            <li>About</li>
            </Link>

            <Link href="/clients">
            <li>Testimonial</li>
             </Link>
        </ul>
         <a
            href={`https://wa.me/8600581048?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            >
        <Button >Contact</Button>
        </a>
      </div> 
    </div>
  )
}

export default Navbar
