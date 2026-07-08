const skills = [
  {
    name: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },
  {
    name: "Xd",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg",
  },
  {
    name: "Af Effects",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg",
  },
  {
    name: "Photoshop",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
  },
  {
    name: "Html5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "Css3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
];

export default function Skills() {
  return (
    <section className="w-full bg-[#F9F4F0]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-5 py-[56px] sm:px-8 lg:h-[533px] lg:px-0">
        {/* Header */}
        <div>
          {/* Skills */}
          <div className="flex h-[32px] w-[110px] items-center gap-[16px]">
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
              Skills
            </p>
          </div>

          {/* Heading */}
          <h2
            className="mt-[24px] w-full max-w-[531px] text-[#333333]"
            style={{
              fontFamily: "Playfair Display",
              fontWeight: 700,
              fontSize: "52px",
              lineHeight: "100%",
              letterSpacing: "0",
            }}
          >
            Exploring My
            <span className="mt-[12px] block">
              Diverse Skill Set
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:flex lg:h-[187px] lg:w-[1280px] lg:justify-between lg:gap-0">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex h-[170px] w-full flex-col items-center justify-center gap-[16px] rounded-[21.77px] bg-[#FFFFFF80] p-[24px] lg:h-[187px] lg:w-[187px] lg:p-[32px]"
              style={{
                boxShadow: "0px 85.26px 181.4px rgba(21,21,21,0.05)",
              }}
            >
              {/* Icon */}
              <img
                src={skill.icon}
                alt={skill.name}
                className="h-[28px] w-[28px] object-contain"
              />

              {/* Skill Name */}
              <p
                style={{
                  fontFamily: "Playfair Display",
                  fontWeight: 700,
                  fontSize: "20px",
                  lineHeight: "100%",
                  letterSpacing: "0",
                }}
                className="text-center text-[#333333]"
              >
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}