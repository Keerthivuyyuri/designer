export default function CTA() {
  return (
    <section className="w-full bg-[#333333]">
      <div className="relative mx-auto flex h-[300px] w-full max-w-[1440px] items-center justify-center overflow-hidden px-5 py-[64px] sm:h-[340px] sm:px-8 lg:h-[400px] lg:px-[80px] lg:py-[96px]">
        {/* Large Eclipse */}
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[44px] border-[#FFFFFF0D] sm:h-[460px] sm:w-[460px] sm:border-[56px] lg:h-[603px] lg:w-[603px] lg:border-[72px]" />

        {/* Stars */}
        <span className="absolute left-[32px] top-[150px] text-[24px] leading-none text-white/70 sm:left-[70px] sm:top-[165px] lg:left-[120px] lg:top-[190px] lg:text-[28px]">
          ✦
        </span>

        <span className="absolute right-[32px] top-[95px] text-[24px] leading-none text-white/70 sm:right-[70px] sm:top-[110px] lg:right-[120px] lg:top-[135px] lg:text-[28px]">
          ✦
        </span>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-[28px] text-center sm:gap-[34px] lg:gap-[40px]">
          <h2 className="font-serif text-[30px] font-bold leading-[38px] text-white sm:text-[32px] sm:leading-[40px] lg:text-[34px] lg:leading-[42px]">
            Let&apos;s Get In Touch
          </h2>

          <a
            href="#contact"
            className="flex h-[48px] w-[220px] items-center justify-center rounded-full bg-[#F9F4F0] font-serif text-[15px] font-semibold text-[#333333] lg:h-[52px] lg:w-[242px] lg:text-[16px]"
          >
            Become a Client
          </a>
        </div>
      </div>
    </section>
  );
}