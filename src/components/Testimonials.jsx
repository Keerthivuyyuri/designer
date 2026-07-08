import testerImg from "../assets/tester.jpg";

export default function Testimonials() {
  return (
    <section id="about" className="w-full bg-[#F9F4F0]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-5 py-[56px] sm:px-8 lg:h-[1008px] lg:px-0">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:h-[194px] lg:w-[1280px] lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-[14px]">
              <span className="h-[2px] w-[30px] bg-[#333333]" />
              <p className="font-serif text-[24px] font-bold leading-[24px] text-[#333333]">
                Testimonials
              </p>
            </div>

            <h2 className="mt-[24px] font-serif text-[42px] font-bold leading-[52px] text-[#333333] sm:text-[48px] sm:leading-[60px] lg:text-[54px] lg:leading-[74px]">
              what Our Client <br />
              Says
            </h2>
          </div>

          <button className="flex h-[56px] w-[190px] items-center justify-center rounded-[40px] bg-[#333333] font-serif text-[16px] font-bold text-white lg:mt-[60px] lg:h-[66px] lg:w-[245px] lg:text-[20px]">
            Become a Client
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-[40px] lg:h-[662px] lg:w-[1280px] lg:flex-row lg:items-start lg:gap-[32px]">
          {/* Left */}
          <div className="flex w-full flex-col lg:mt-[80px] lg:w-[626px]">
            {/* Card */}
            <div className="relative rounded-[24px] bg-white px-[24px] py-[28px] sm:px-[36px] sm:py-[34px] lg:h-[346px] lg:w-[626px]">
              {/* Quote */}
              <span className="absolute left-[24px] top-[12px] flex h-[94px] w-[62px] items-center justify-center font-serif text-[92px] leading-none text-[#333333] opacity-[0.12]">
                “
              </span>

              {/* Text */}
              <div className="ml-[72px] w-full max-w-[468px]">
                <p
                  className="text-[#333333]"
                  style={{
                    fontFamily: "Lato, sans-serif",
                    fontWeight: 400,
                    fontSize: "21.77px",
                    lineHeight: "167%",
                    letterSpacing: "0",
                  }}
                >
                  Working with Randa was an absolute pleasure! Her exceptional
                  talent in UI/UX design truly shone through in every aspect of
                  our project. Not only did she demonstrate a deep understanding
                  of user needs, but she also s
                </p>
              </div>

              {/* Author */}
              <div className="mt-8 flex flex-col gap-[4px] lg:absolute lg:bottom-[24px] lg:left-[36px] lg:h-[61px] lg:w-[295px]">
                <h3 className="font-['Readex_Pro'] text-[24px] font-bold leading-[30px] text-[#333333]">
                  Carolyn Willms
                </h3>

                <p className="font-['Readex_Pro'] text-[14px] font-normal leading-[18px] text-[#6B6864]">
                  Global Accountability Officer
                </p>
              </div>
            </div>

            {/* Slider */}
            <div className="ml-auto mt-[34px] flex h-[60px] w-[223px] items-center justify-between">
              <button className="flex h-[24px] w-[24px] items-center justify-center text-[42px] leading-none text-[#333333]">
                ‹
              </button>

              <div className="flex flex-col items-center">
                <span className="flex h-[24px] w-[120.63px] items-center justify-center gap-[24px] font-serif text-[11px] italic leading-[24px] text-[#333333]">
                  Swipe
                </span>

                <div className="mt-[2px] flex items-end gap-[6px]">
                  <span className="font-serif text-[42px] leading-none text-[#333333]">
                    01
                  </span>

                  <span className="mb-[3px] font-serif text-[13px] leading-none text-[#333333]">
                    / 20
                  </span>
                </div>
              </div>

              <button className="flex h-[24px] w-[24px] items-center justify-center text-[42px] leading-none text-[#333333]">
                ›
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="h-[420px] w-full overflow-hidden rounded-[24px] border border-[#686665] sm:h-[520px] lg:h-[640px] lg:w-[600px]">
            <img
              src={testerImg}
              alt="Client"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}