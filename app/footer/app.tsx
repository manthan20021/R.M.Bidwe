import Link from "next/link"
import { Map } from "lucide-react"

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* Logo Section */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Map className="text-purple-600 w-6 h-6" />
            <span className="font-bold text-lg">R.M.Bidwe</span>
          </div>
          <p className="text-sm text-gray-500">
            Professional Land Survey Services
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-lg">Quick Links</h3>

          <Link href="/">Home</Link>
          <Link href="/srvises">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/call-to-action">Contact</Link>
          <Link href="/clients">Testimonials</Link>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-lg">Services</h3>

          <p>Building Layout Design and Marking Work</p>
          <p>Topographic Survey</p>
          <p>Area Confirmation</p>
          <p>Boundary Fixing</p>
          <p>Real Estate and Revenue Survey</p>
          <p>Road, Canal, Dam, and Railway Survey Work</p>
          <p>DGPS Survey</p>
          <p>Drone Mapping Survey</p>
        </div>

      </div>

      {/* Bottom line */}
      <div className="border-t text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} R.M.Bidwe Survey Services. All rights reserved.
      </div>
    </footer>
  )
}