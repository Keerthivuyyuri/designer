import { FaInstagram } from "react-icons/fa";
import { FiDribbble } from "react-icons/fi";
import behance from "../assets/behance.png";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-[#F9F4F0]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-12 px-5 pb-[70px] pt-[84px] sm:px-8 lg:flex-row lg:gap-0 lg:px-[40px]">
        {/* Left Content */}
        <div className="flex w-full max-w-[610px] flex-col">
          {/* Heading */}
          <div className="flex flex-col gap-[24px]">
            <div className="flex items-center gap-[16px]">
              <span className="h-[2px] w-[30px] bg-[#333333]" />

              <p className="font-serif text-[24px] font-bold leading-[24px] text-[#333333]">
                Testimonials
              </p>
            </div>

            <h2 className="font-serif text-[42px] font-bold leading-[50px] tracking-[-1px] text-[#333333] sm:text-[50px] sm:leading-[58px] lg:text-[58px] lg:leading-[66px]">
              Let&apos;s Get in <br />
              Touch
            </h2>
          </div>

          {/* Description */}
          <div className="mt-[42px] w-full max-w-[610px]">
            <p className="font-serif text-[20px] leading-[28px] text-[#8C8986] lg:text-[24px] lg:leading-[30px]">
              Have a question, feedback, or interested in collaborating?
              <br />
              We&apos;d love to hear from you!
            </p>
          </div>

          {/* Follow */}
          <div className="mt-[38px] flex flex-col gap-[16px]">
            <h3 className="font-['Readex_Pro'] text-[20px] font-bold leading-[36px] text-[#333333]">
              Follow
            </h3>

            <div className="flex flex-wrap gap-[12px]">
              {/* Medium */}
              <button className="flex h-[36px] w-[114px] items-center justify-center gap-[8px] rounded-[32px] border border-[#9B9690] px-[16px] py-[8px]">
                <FaInstagram size={14} className="text-[#6B6864]" />
                <span className="font-['Readex_Pro'] text-[13px] text-[#6B6864]">
                  Medium
                </span>
              </button>

              {/* Dribbble */}
              <button className="flex h-[36px] w-[114px] items-center justify-center gap-[8px] rounded-[32px] border border-[#9B9690] px-[16px] py-[8px]">
                <FiDribbble size={14} className="text-[#6B6864]" />
                <span className="font-['Readex_Pro'] text-[13px] text-[#6B6864]">
                  Dribble
                </span>
              </button>

              {/* Behance */}
              <button className="flex h-[36px] w-[114px] items-center justify-center gap-[8px] rounded-[32px] border border-[#9B9690] px-[16px] py-[8px]">
                <img
                  src={behance}
                  alt="Behance"
                  className="h-[14px] w-[14px] object-contain"
                />

                <span className="font-['Readex_Pro'] text-[13px] text-[#6B6864]">
                  Behance
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <form className="w-full rounded-[22px] border border-[#e1dcd6] bg-transparent px-[28px] pt-[40px] lg:h-[360px] lg:w-[460px]">
          <input
            type="text"
            placeholder="Name"
            className="h-[42px] w-full border-b border-[#ddd7d2] bg-transparent font-serif text-[14px] leading-[20px] text-[#333333] outline-none placeholder:text-[#8c8986]"
          />

          <div className="mt-[31px] grid grid-cols-1 gap-[30px] sm:grid-cols-2">
            <input
              type="text"
              placeholder="Phone"
              className="h-[42px] border-b border-[#ddd7d2] bg-transparent font-serif text-[14px] leading-[20px] text-[#333333] outline-none placeholder:text-[#8c8986]"
            />

            <input
              type="email"
              placeholder="Email"
              className="h-[42px] border-b border-[#ddd7d2] bg-transparent font-serif text-[14px] leading-[20px] text-[#333333] outline-none placeholder:text-[#8c8986]"
            />
          </div>

          <textarea
            placeholder="Message"
            rows="2"
            className="mt-[31px] h-[52px] w-full resize-none border-b border-[#ddd7d2] bg-transparent font-serif text-[14px] leading-[20px] text-[#333333] outline-none placeholder:text-[#8c8986]"
          />

          <button
            type="submit"
            className="mt-[31px] flex h-[60px] w-[220px] items-center justify-center rounded-full bg-[#333333] font-serif text-[18px] font-bold text-white"
          >
            Send a Message
          </button>
        </form>
      </div>
    </section>
  );
}