import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "About", "Services", "Portfolio", "Blog", "Contact"];

  return (
    <header className="w-full border-b border-[#DDD7D2] bg-[#F9F4F0]">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[80px] lg:px-[40px]">
        <h1 className="font-['Open_Sans'] text-[24px] font-semibold leading-none text-[#222222]">
          logo
        </h1>

        <nav className="hidden items-center gap-[52px] lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-['Readex_Pro'] text-[16px] leading-[24px] text-[#111111] transition-colors ${
                item === "Home" ? "font-bold" : "font-normal"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden h-[44px] items-center justify-center rounded-full bg-[#222222] px-[22px] font-['Readex_Pro'] text-[14px] font-medium text-white sm:flex"
        >
          Let's Connect
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD7D2] text-[#222222] lg:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#DDD7D2] bg-[#F9F4F0] px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-['Readex_Pro'] text-[16px] text-[#111111]"
              >
                {item}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex h-[44px] w-[160px] items-center justify-center rounded-full bg-[#222222] font-['Readex_Pro'] text-[14px] font-medium text-white"
            >
              Let's Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}