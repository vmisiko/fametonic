import Image from "next/image"
import {  ChevronRight } from "lucide-react"
import Btn from "./components/Btn"
import Nav from "./components/Nav"
import PromotionBanner from "./components/PromotionBanner"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#010101] text-white overflow-hidden z-10">
      {/* Promotional Banner */}
      <PromotionBanner />

      {/*  Navigation */}
      <Nav />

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
                <span className="absolute inset-0 text-[#00e7f9] opacity-50 blur-[1px] translate-x-[1px]">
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
      <section className="hidden md:flex relative container  mx-auto px-10 py-12 md:pb-20 flex-col md:flex-row relative  -mt-5">
        {/* Left Column - Text Content */}
        <div className="md:w-[520px] mb-10 md:mb-0 z-10">
          <h1 className="text-[35px] font-bold  leading-tight font-figtree">
            Want to Turn Social Media Into a Profitable Career?
          </h1>
          <h2 className="text-[35px] font-bold  text-[#00e7f9] relative font-urbanist leading-none tracking-normal align-middle drop-shadow-[0_4px_4px_rgba(252,0,78,1)]">
            Discover your way to success with Fametonic:
          </h2>

          <ul className="space-y-2 mt-5">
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

          <div className="space-y-3 w-[313px] mt-7">
            
            <Btn className="w-full"> <span className="flex items-center justify-center"> GET STARTED <ChevronRight className="ml-2 h-5 w-5" /> </span></Btn> 
            <p className="text-sm text-center text-[#a9a9a9]">1-minute quiz for personalized insights</p>
          </div>

          <footer className="text-xs text-[#a9a9a9] mt-7">
            <p className="mb-2">
              By clicking &quot;Get Started&quot;, you agree with Terms and Conditions, Privacy Policy, Subscription Terms
            </p>
            <p>Fametonic 2025 ©All Rights Reserved.</p>
          </footer>
        </div>

        {/* Right Column - Phone Image */}
        <div className="md:w-1/2 relative right-20  -mt-10 z-0 ">
          <div className="w-full h-full mt-10" >
              <Image
                src="/influ_mobile_mockup.svg"
                alt="Fametonic"
                width={666}
                height={676}
                className=" object-contain drop-shadow-2xl z-0 -mt-24 ml-3" 
                unoptimized
              />
          </div>
        </div>
      </section>
    </main>
  )
}

