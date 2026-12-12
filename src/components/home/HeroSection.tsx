
import { FaLongArrowAltRight } from "react-icons/fa";
import { MdOutlineLocalOffer } from "react-icons/md";
import apple_logo from "../../assets/apple_logo.png";
import heroimg from "../../assets/heroimgs.png";

const HeroSection = () => {
  return (
    <section className="relative mx-auto mt-0 w-full max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e697b] to-[#8bc1dc] px-6 py-10 text-white shadow-md sm:px-10 md:py-12 lg:px-16 lg:py-14">

      {/* Background Decorations */}
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/5" />
      <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/5" />

      <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row md:gap-5">

        {/* Left Content */}
        <div className="flex w-full flex-col items-center gap-5 text-center md:w-1/2 md:items-start md:text-left">

          {/* Collection Badge */}
          <div className="flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <img
              src={apple_logo}
              alt="Apple"
              className="h-6 w-6 object-contain"
            />
            <p className="text-xs font-medium tracking-wide text-white sm:text-sm">
              Electronics Collection
            </p>
          </div>

          {/* Heading */}
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-orange-300">
              Upgrade Your Lifestyle
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Up to <span className="text-orange-300">10% OFF</span>
              <br />
              Voucher
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-gray-200 md:mx-0 sm:text-base">
              Discover the latest electronics and get amazing deals on your
              favorite gadgets and accessories.
            </p>
          </div>

          {/* Offer Info */}
          <div className="flex items-center gap-2 text-sm font-medium text-orange-200">
            <MdOutlineLocalOffer size={19} />
            <span>Limited Time Offer</span>
          </div>

          {/* Shop Button */}
          <button
            type="button"
            className="group mt-1 flex items-center gap-3 rounded-lg bg-[#D95103] px-7 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl"
          >
            Shop Now
            <FaLongArrowAltRight className="transition-transform duration-300 group-hover:translate-x-2" size={18} />
          </button>

        </div>

        {/* Right Image */}
        <div className="relative flex w-full items-center justify-center md:w-1/2">

          <div className="absolute h-80 w-75 rounded-full bg-white/10 blur-2xl sm:h-72 sm:w-72" />

          <img
            src={heroimg}
            alt="Electronics collection featuring a smartphone, laptop, earbuds, and smartwatch"
            className="relative z-10 h-auto w-full max-w-[500px] object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105 sm:max-w-md lg:max-w-lg"
          />

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
