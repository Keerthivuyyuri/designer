import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section id="portfolio" className="w-full bg-[#F9F4F0]">
      <div className="mx-auto grid min-h-[705px] w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-5 pb-[56px] pt-[56px] sm:px-8 lg:grid-cols-[515px_460px] lg:justify-between lg:gap-0 lg:px-[40px]">
        {/* Left Side */}
        <div className="flex w-[515px] flex-col gap-[32px]">
          {/* Portfolio */}
          <div className="flex h-[32px] w-[134px] items-center gap-[16px]">
            <span className="h-[2px] w-[30px] bg-[#333333]" />

            <p
              style={{
                fontFamily: "Playfair Display",
                fontWeight: 700,
                fontSize: "24px",
                lineHeight: "100%",
                letterSpacing: "0",
              }}
              className="text-[#333333]"
            >
              Portfolio
            </p>
          </div>

          {/* Heading */}
          <h1
            className="h-[152px] w-[515px] text-[#333333]"
            style={{
              fontFamily: "Playfair Display",
              fontWeight: 700,
              fontSize: "72px",
              lineHeight: "100%",
              letterSpacing: "0",
            }}
          >
            Loujain
            <br />
            Muhammed
          </h1>

          {/* Description */}
          <p
            className="h-[87px] w-[515px] text-[#686665]"
            style={{
              fontFamily: "Lato",
              fontWeight: 500,
              fontSize: "22px",
              lineHeight: "28.8px",
              letterSpacing: "0",
            }}
          >
            Welcome to 'Designing where innovation knows no bounds. With a
            passion for pushing the boundaries of UI/UX design.
          </p>

          {/* UI-UX Box */}
          <div className="relative h-[99px] w-[496px] border-[2px] border-[#686665]">
            {/* Corner Squares */}
            <span className="absolute -left-[8px] -top-[8px] h-4 w-4 border border-[#686665] bg-[#EFC356]" />
            <span className="absolute -right-[8px] -top-[8px] h-4 w-4 border border-[#686665] bg-[#EFC356]" />
            <span className="absolute -bottom-[8px] -left-[8px] h-4 w-4 border border-[#686665] bg-[#EFC356]" />
            <span className="absolute -bottom-[8px] -right-[8px] h-4 w-4 border border-[#686665] bg-[#EFC356]" />

            {/* Title */}
            <h2
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[#333333]"
              style={{
                fontFamily: "Readex Pro",
                fontWeight: 700,
                fontSize: "48px",
                lineHeight: "67px",
                letterSpacing: "0",
              }}
            >
              UI-UX Designer
            </h2>
          </div>

          {/* Button */}
          <a
            href="#contact"
            className="flex h-[66px] w-[245px] items-center justify-center rounded-[40px] bg-[#161616] px-[48px] py-[24px] text-white"
            style={{
              fontFamily: "Playfair Display",
              fontWeight: 700,
              fontSize: "20px",
              lineHeight: "100%",
              letterSpacing: "0",
            }}
          >
            Become a Client
          </a>
        </div>

        {/* Middle Circular Badge */}
        <div className="absolute left-1/2 top-[360px] z-20 hidden h-[101px] w-[101px] -translate-x-1/2 lg:block">
          <svg width="101" height="101" viewBox="0 0 101 101">
            <defs>
              <path
                id="circlePath"
                d="M50.5,50.5 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
              />
            </defs>
            <text
              style={{
                fontFamily: "Times New Roman",
                fontSize: "14.22px",
                fontWeight: 400,
                letterSpacing: "2px",
                fill: "#333333",
              }}
            >
              <textPath href="#circlePath">lorem ipsum dolor sit amet</textPath>
            </text>

            <path
              d="M50.5 62s-13-8-17-14.2C30 42.2 33 35.5 40.5 35.5c3.6 0 6 2.2 7.2 4.1 1.2-1.9 3.6-4.1 7.2-4.1 7.5 0 10.5 6.7 7 12.3C63.5 54 50.5 62 50.5 62z"
              fill="#EFC356"
            />
          </svg>
        </div>

        {/* Right Side */}
        <div className="relative mx-auto h-[460px] w-[340px] sm:h-[560px] sm:w-[430px] lg:mx-0 lg:h-[594px] lg:w-[460px]">
          <div className="relative h-[460px] w-[340px] rounded-[717px] border-[0.9px] border-[#333333] p-[10px] sm:h-[560px] sm:w-[430px] lg:h-[593.6px] lg:w-[460px]">
            <img
              src={heroImg}
              alt="Loujain Muhammed"
              className="h-full w-full rounded-[717px] object-cover"
            />
          </div>

          <a
            href="#contact"
            className="absolute right-[-8px] top-[22px] z-20 flex h-[37px] w-[131px] items-center justify-center rounded-[56px] border border-[#333333] bg-white"
            style={{
              fontFamily: "Playfair Display",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "16px",
              color: "#333333",
              boxShadow: "6px 6px 0px #333333",
            }}
          >
            Let's Connect
          </a>

          <div className="absolute bottom-[48px] left-[-170px] z-20 flex h-[84px] w-[260px] items-center rounded-[16px] border border-[#303030] bg-white px-[18px] shadow-[6px_7px_0_#303030]">
            <p
              className="w-[243px] text-[#333333]"
              style={{
                fontFamily: "Playfair Display",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "20px",
                letterSpacing: "0",
              }}
            >
              Working with Randa for our UI/UX design needs was an absolute
              game-changer for our project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
