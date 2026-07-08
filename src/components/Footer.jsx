import {
  FaFacebookSquare,
  FaInstagram,
} from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#DDD7D2] bg-[#F9F4F0]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-6 px-5 py-8 sm:px-8 lg:h-[96px] lg:flex-row lg:justify-between lg:gap-0 lg:px-[40px] lg:py-0">
        {/* Left */}
        <p className="text-center font-['Open_Sans'] text-[15px] font-normal leading-[20px] text-[#6B6B6B] lg:text-left">
          All rights reserved by the user frameup.io.
        </p>

        {/* Center */}
        <nav className="flex flex-wrap items-center justify-center gap-x-[24px] gap-y-3 lg:flex-nowrap lg:gap-[46px]">
          {["Pages", "Pages", "Pages", "Pages", "Pages"].map(
            (item, index) => (
              <a
                key={index}
                href="/"
                className="font-serif text-[18px] font-normal text-[#2F2F2F] transition-colors hover:text-black"
              >
                {item}
              </a>
            )
          )}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-[18px] text-[20px] text-[#6B6B6B]">
          <FaFacebookSquare className="cursor-pointer transition-colors hover:text-black" />
          <RiTwitterXLine className="cursor-pointer transition-colors hover:text-black" />
          <FaInstagram className="cursor-pointer transition-colors hover:text-black" />
        </div>
      </div>
    </footer>
  );
}