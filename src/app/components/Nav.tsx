import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"
export default function Nav() {
  return (
    <nav className="container max-w-7xl mx-auto flex items-center justify-between md:justify-start px-5 md:pl-10 md:pr-20 py-6">
    
        <div className="hidden md:flex flex-row justify-between w-[80%]">
          {/* Desktop logo - Aligned to start */}
          <div className="hidden md:flex self-start">
            <Image src="/logo.svg" alt="Fametonic" width={180} height={60} className="relative z-10" />
          </div>

          {/* Desktop navigation - Moved next to the logo */}
          <div className="hidden md:flex gap-8 ml-10">
            <Link href="#about" className="text-[#a9a9a9] hover:text-white transition">
              About us
            </Link>
            <Link href="#contact" className="text-[#a9a9a9] hover:text-white transition">
              Contact
            </Link>
          </div>
        </div>

        {/* Mobile logo - Centered */}
        <div className="md:hidden flex justify-center flex-1">
          <Image src="/logo.svg" alt="Fametonic" width={107.78} height={46.07} className="relative z-10" />
        </div>

        {/* Mobile menu button */}
        <button className="text-white p-2 md:hidden">
          <Menu size={28} />
        </button>

      </nav>)
}

