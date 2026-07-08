import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="blog" className="w-full bg-[#F9F4F0]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-5 py-[56px] sm:px-8 lg:px-0">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:h-[194px] lg:flex-row lg:items-start lg:justify-between">
          {/* Left */}
          <div>
            <div className="flex h-[32px] w-[240px] items-center gap-[16px]">
              <span className="h-[2px] w-[30px] bg-[#333333]" />

              <p
                style={{
                  fontFamily: "Playfair Display",
                  fontWeight: 700,
                  fontSize: "24px",
                  lineHeight: "100%",
                }}
                className="text-[#333333]"
              >
                Latest Projects
              </p>
            </div>

            <h2
              className="mt-[20px] w-full max-w-[460px] text-[#333333]"
              style={{
                fontFamily: "Playfair Display",
                fontWeight: 700,
                fontSize: "56px",
                lineHeight: "100%",
              }}
            >
              Projects and
              <span className="mt-[10px] block">practice</span>
            </h2>
          </div>

          {/* Button */}
          <button className="flex h-[56px] w-[180px] items-center justify-center rounded-[40px] bg-[#333333] px-[32px] py-[18px] font-serif text-[16px] font-bold text-white lg:mt-[64px] lg:h-[66px] lg:w-[237px] lg:px-[48px] lg:py-[24px] lg:text-[20px]">
            See More
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[32px]">
          {projects.map((item, index) => (
            <article
              key={index}
              className="rounded-[24px] bg-[#FFFFFF80] p-[24px]"
              style={{
                boxShadow: "0px 85.26px 181.4px rgba(21,21,21,0.05)",
              }}
            >
              <p
                style={{
                  fontFamily: "Playfair Display",
                  fontWeight: 700,
                  fontSize: "32px",
                  lineHeight: "100%",
                }}
                className="text-[#B7B1AB]"
              >
                {String(index + 1).padStart(2, "0")}
              </p>

              <h3
                className="mt-[10px] flex h-[38px] w-full max-w-[341.33px] items-center text-[#00000080]"
                style={{
                  fontFamily: "Lato, sans-serif",
                  fontWeight: 500,
                  fontSize: "32px",
                  lineHeight: "100%",
                  letterSpacing: "0",
                  verticalAlign: "middle",
                }}
              >
                {item.title}
              </h3>

              <div className="mt-[16px] flex flex-wrap gap-[8px]">
                {item.tags.map((tag) => (
                  <div
                    key={tag}
                    className="flex h-[35px] w-[135px] items-center justify-center gap-[8px] rounded-[32px] border border-[#00000080] px-[16px] py-[8px]"
                  >
                    <span
                      style={{
                        fontFamily: "Playfair Display",
                        fontWeight: 700,
                        fontSize: "14px",
                        lineHeight: "100%",
                        letterSpacing: "0",
                      }}
                      className="flex h-[19px] w-[103px] items-center justify-center whitespace-nowrap text-[#00000080]"
                    >
                      {tag}
                    </span>
                  </div>
                ))}
              </div>

              <img
                src={item.img}
                alt={item.title}
                className="mt-[18px] h-[220px] w-full rounded-[12px] object-cover sm:h-[230px]"
              />

              <button className="mt-[18px] rounded-full bg-[#111111] px-[18px] py-[8px] font-serif text-[11px] font-semibold text-white">
                View project
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}