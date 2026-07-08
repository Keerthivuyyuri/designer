import serviceImg from "../assets/service.jpg";

const serviceItems = [
  {
    title: "User Experience (UX)",
    desc: "A dedicated UI/UX designer passionate about creating captivating digital experiences. With a keen eye for detail and a love for problem-solving.",
    bullets: ["Persona", "Persona", "Persona", "Persona"],
  },
  { title: "Front-End Development" },
  { title: "User Experience (UX)" },
  { title: "Website Optimization" },
  { title: "User Interface (UI) Design" },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-[#F9F4F0]">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-[72px] pt-[56px] sm:px-8 lg:px-[80px]">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:h-[194px] lg:w-[1280px] lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col">
            <div className="flex h-[32px] w-[180px] items-center gap-[16px]">
              <span className="h-[2px] w-[32px] bg-[#333333]" />

              <p
                style={{
                  fontFamily: "Playfair Display",
                  fontWeight: 700,
                  fontSize: "24px",
                  lineHeight: "100%",
                  letterSpacing: "0",
                }}
                className="h-[32px] w-[132px] text-[#333333]"
              >
                My Services
              </p>
            </div>

            <h2
              className="mt-[12px] w-full max-w-[531px] text-[#333333] lg:h-[150px] lg:w-[531px]"
              style={{
                fontFamily: "Playfair Display",
                fontWeight: 700,
                fontSize: "52px",
                lineHeight: "100%",
                letterSpacing: "0",
              }}
            >
              Unmatched Services
              <span className="mt-[10px] block">for Your Needs</span>
            </h2>
          </div>

          <button
            className="flex h-[56px] w-[190px] items-center justify-center rounded-[40px] bg-[#333333] px-[32px] py-[18px] text-white lg:mt-[64px] lg:h-[66px] lg:w-[237px] lg:px-[48px] lg:py-[24px]"
            style={{
              fontFamily: "Readex Pro",
              fontWeight: 700,
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0",
            }}
          >
            Start a Project
          </button>
        </div>

        {/* Content */}
        <div className="mt-[48px] flex flex-col gap-[32px] lg:grid lg:grid-cols-[624px_624px] lg:gap-[32px]">
          <div className="h-[360px] w-full overflow-hidden rounded-[24px] border border-[#686665] bg-[#3333331A] sm:h-[520px] lg:h-[659px] lg:w-[624px]">
            <img
              src={serviceImg}
              alt="Service"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="w-full bg-[#F9F4F0] lg:h-[659px] lg:w-[624px] lg:pl-[20px]">
            {serviceItems.map((item, index) => (
              <div
                key={index}
                className={`bg-[#F9F4F0] ${
                  index === 0
                    ? "p-6 lg:h-[231px] lg:p-[32px]"
                    : "flex items-center justify-between p-6 lg:h-[107px] lg:p-[32px]"
                } ${
                  index !== serviceItems.length - 1
                    ? "border-b border-[#68666533]"
                    : ""
                }`}
              >
                {index === 0 ? (
                  <div className="flex justify-between gap-4">
                    <div className="flex flex-col gap-[16px]">
                      <div className="flex h-[43px] w-full flex-col gap-[8px] lg:w-[463px]">
                        <h3 className="font-serif text-[22px] font-bold leading-[30px] text-[#333333] lg:text-[24px] lg:leading-[32px]">
                          — {item.title}
                        </h3>
                      </div>

                      <p className="w-full font-['Readex_Pro'] text-[13px] leading-[16px] text-[#8C8986] lg:w-[460px]">
                        {item.desc}
                      </p>

                      <div className="grid grid-cols-2 gap-x-[32px] gap-y-[8px] lg:gap-x-[56px]">
                        {item.bullets.map((bullet, i) => (
                          <p
                            key={i}
                            className="font-['Readex_Pro'] text-[13px] leading-[16px] text-[#8C8986]"
                          >
                            + {bullet}
                          </p>
                        ))}
                      </div>
                    </div>

                    <span className="font-serif text-[28px] leading-[32px] text-[#BDB6AF] lg:text-[32px]">
                      01
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex h-[43px] w-full flex-col justify-center lg:w-[463px]">
                      <h3 className="font-serif text-[20px] font-bold leading-[28px] text-[#333333] sm:text-[22px] lg:text-[24px] lg:leading-[32px]">
                        — {item.title}
                      </h3>
                    </div>

                    <span className="font-serif text-[28px] leading-[32px] text-[#BDB6AF] lg:text-[32px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}