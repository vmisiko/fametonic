import Image from "next/image"
import Link from "next/link"
import {  ChevronRight, Menu } from "lucide-react"
import Btn from "./components/Btn"
export default function Home() {
  return (
    <main className="min-h-screen bg-[#010101] text-white overflow-hidden z-10">
      {/* Promotional Banner */}
      <div className="w-full bg-gradient-to-r from-[#fc004e] to-[#00e7f9] py-4 px-4 text-center text-white">
        <p className="text-sm md:text-base">
          <span className="mr-2">🚀</span>
          <span className="font-bold text-[#00e7f9]">FRESH BEGINNINGS SALE:</span> Extra 25% OFF, Limited Spots - start
          your journey today!
        </p>
      </div>

      {/* Mobile Navigation */}
      <nav className="container max-w-7xl mx-auto flex items-center justify-between px-5 md:pl-10 md:pr-20  py-6">
        <div className="md:hidden"></div>
        <div className="relative">
      
          {/* mobile logo */}
          <div className="md:hidden flex justify-center">            
            <Image src="/logo.svg" alt="Fametonic" width={107.78} height={46.07} className="relative z-10" />
          </div>
          

          {/* Desktop logo */}
          <div className="hidden md:block">
            <Image src="/logo.svg" alt="Fametonic" width={180} height={60} className="relative z-10" />
          </div>
        </div>

        {/* Mobile menu button */}
        <button className="text-white p-2 md:hidden">
          <Menu size={28} />
        </button>

        {/* Desktop navigation */}
        <div className="hidden md:flex gap-8">
          <Link href="#about" className="text-[#a9a9a9] hover:text-white transition">
            About us
          </Link>
          <Link href="#contact" className="text-[#a9a9a9] hover:text-white transition">
            Contact
          </Link>
        </div>
      </nav>

      {/* Mobile Hero Section */}
      <div className="md:hidden">
        <div className="relative px-4 pb-12 -mt-5">
        <Image
              src="/influ_mobile_mockup.svg"
              alt="Fametonic App Dashboard"
              width={390}
              height={426}
              className="object-contain drop-shadow-2xl relative z-10 mx-auto"
              unoptimized
            />

          {/* Mobile Text Content */}
          <div className="text-center">
            <h1 className="md:text-3xl text-[25px] font-bold  leading-tight font-figtree">
              Want to Turn Social Media Into a Profitable Career?
            </h1>
            <h2 className="text-[25px] md:text-2xl font-bold mb-8 text-[#00e7f9] relative font-urbanist leading-none tracking-normal align-middle drop-shadow-[0_4px_4px_rgba(252,0,78,1)]">
              <span className="relative inline-block">
                Discover your way to success with Fametonic:
                <span className="absolute inset-0 text-[#fc004e] opacity-50 blur-[1px] -translate-x-[2px]">
                  Discover your way to success with Fametonic:
                </span>
                <span className="absolute inset-0 text-[#00e7f9] opacity-50 blur-[1px] translate-x-[3px]">
                  Discover your way to success with Fametonic:
                </span>
              </span>
            </h2>

            <ul className="space-y-2 mb-6 text-left max-w-xs mx-auto">
              <li className="flex items-start">
                <span className="text-[#00e7f9] mr-3 text-xl">✨</span>
                <span>Start growing your influence right away—no waiting required!</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#00e7f9] mr-3 text-xl">✨</span>
                <span>Create viral TikToks and Reels step by step with easy-to-follow lessons</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#00e7f9] mr-3 text-xl">✨</span>
                <span>Use a Personal AI Worker to boost your content</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#00e7f9] mr-3 text-xl">✨</span>
                <span>Learn from expert-led courses designed for aspiring influencers</span>
              </li>
            </ul>

            {/* Mobile Terms */}
            <p className="text-xs text-[#a9a9a9] mb-4 px-4">
              By clicking &quot;Get Started&quot;, you agree with Terms and Conditions, Privacy Policy, Subscription Terms
            </p>
            <p className="text-xs text-[#a9a9a9] mb-6">Fametonic 2025 ©All Rights Reserved.</p>

            {/* Mobile CTA Button */}
            <div className="px-4 space-y-3">

              <Btn className="w-full"> <span className="flex items-center justify-center"> GET STARTED <ChevronRight className="ml-2 h-5 w-5" /> </span></Btn> 


              <p className="text-sm text-center text-[#a9a9a9]">1-minute quiz for personalized insights</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Hero Section */}
      <section className="hidden md:flex container  mx-auto px-10 py-12 md:pb-20 flex-col md:flex-row items-center relative -mt-10">
        {/* Left Column - Text Content */}
        <div className="md:w-1/2 mb-10 md:mb-0 z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight font-figtree">
            Want to Turn Social Media Into a Profitable Career?
          </h1>
          <h2 className="text-[35px] font-bold mb-8 text-[#00e7f9] relative font-urbanist leading-none tracking-normal align-middle drop-shadow-[0_4px_4px_rgba(252,0,78,1)]">
            Discover your way to success with Fametonic:
          </h2>

          <ul className="space-y-5 mb-10">
            <li className="flex items-start">
              <span className="text-[#00e7f9] mr-3">✨</span>
              <span>Start growing your influence right away—no waiting required!</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00e7f9] mr-3">✨</span>
              <span>Create viral TikToks and Reels step by step with easy-to-follow lessons</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00e7f9] mr-3">✨</span>
              <span>Use a Personal AI Worker to boost your content</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#00e7f9] mr-3">✨</span>
              <span>Learn from expert-led courses designed for aspiring influencers</span>
            </li>
          </ul>

          <div className="space-y-3 w-[313px]">
            
            <Btn className="w-full"> <span className="flex items-center justify-center"> GET STARTED <ChevronRight className="ml-2 h-5 w-5" /> </span></Btn> 
            <p className="text-sm text-center text-[#a9a9a9]">1-minute quiz for personalized insights</p>
          </div>
        </div>

        {/* Right Column - Phone Image */}
        <div className="md:w-1/2 relative flex items-center justify-center">
          <div className="w-full h-full" >
              <Image
                src="/influ_mobile_mockup.svg"
                alt="Fametonic"
                width={666}
                height={676}
                className=" object-contain drop-shadow-2xl z-0" 
                unoptimized
              />
          </div>
        </div>
      </section>

      {/* Desktop Footer */}
      <footer className="hidden md:block container max-w-7xl mx-auto px-4 py-6 text-xs text-[#a9a9a9]">
        <p className="mb-2">
          By clicking &quot;Get Started&quot;, you agree with Terms and Conditions, Privacy Policy, Subscription Terms
        </p>
        <p>Fametonic 2025 ©All Rights Reserved.</p>
      </footer>
    </main>
  )
}

