import verizon from "../assets/verizon.png";
import lenovo from "../assets/lenovo.png";
import slack from "../assets/slack.png";
import youtube from "../assets/youtube.png";
import amazon from "../assets/amazon.png";
import google from "../assets/google.png";
import microsoft from "../assets/microsoft.png";

export default function Clients() {
  const clients = [
    {
      name: "Verizon",
      img: verizon,
      className: "h-[30px] sm:h-[34px] lg:h-[38px] w-auto",
    },
    {
      name: "Lenovo",
      img: lenovo,
      className: "h-[34px] sm:h-[38px] lg:h-[44px] w-auto",
    },
    {
      name: "Slack",
      img: slack,
      className: "h-[32px] sm:h-[36px] lg:h-[42px] w-auto",
    },
    {
      name: "YouTube",
      img: youtube,
      className: "h-[30px] sm:h-[34px] lg:h-[40px] w-auto",
    },
    {
      name: "Amazon",
      img: amazon,
      className: "h-[32px] sm:h-[36px] lg:h-[42px] w-auto",
    },
    {
      name: "Google",
      img: google,
      className: "h-[32px] sm:h-[36px] lg:h-[42px] w-auto",
    },
    {
      name: "Microsoft",
      img: microsoft,
      className: "h-[30px] sm:h-[34px] lg:h-[38px] w-auto",
    },
  ];

  return (
    <section className="w-full border-y border-[#DDD7D2] bg-[#F9F4F0]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-5 py-8 sm:px-8 sm:py-10 lg:h-[170px] lg:justify-center lg:gap-[28px] lg:px-0 lg:py-[12px]">

        {/* Heading */}
        <div className="flex items-center gap-[16px] lg:h-[32px] lg:w-[318px]">
          <span className="h-[2px] w-[32px] bg-[#333333]" />

          <p
            style={{
              fontFamily: "Playfair Display",
              fontWeight: 600,
              fontSize: "24px",
              lineHeight: "100%",
              letterSpacing: "-1.2%",
            }}
            className="text-[#333333]"
          >
            +240 satisfied clients
          </p>
        </div>

        {/* Logos */}
        <div className="grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-4 lg:mt-[-8px] lg:flex lg:h-[56px] lg:w-full lg:items-center lg:justify-between">
          {clients.map((client) => (
            <img
              key={client.name}
              src={client.img}
              alt={client.name}
              className={`${client.className} object-contain`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}