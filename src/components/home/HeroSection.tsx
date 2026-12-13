import { FaLongArrowAltRight } from "react-icons/fa";
import { MdOutlineLocalOffer } from "react-icons/md";
import apple_logo from "../../assets/apple_logo.png";
import heroimg from "../../assets/heroimgs.png";

type HeroSectionProps = {
  onShopNow?: () => void;
};

const HeroSection = ({ onShopNow }: HeroSectionProps) => {
  return (
    <section className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f3d4a] via-[#1e697b] to-[#3b8ea8] px-6 py-8 text-white shadow-lg sm:px-10 lg:px-14">
      <div className="grid items-center gap-6 md:grid-cols-2">
        {/* Content */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/20">
            <img
              src={apple_logo}
              alt="Apple"
              className="h-5 w-5 object-contain"
            />
            <span className="text-xs font-medium sm:text-sm">
              Electronics Collection
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Get a
            <span className="block text-orange-300">10% off voucher</span>
          </h1>

          <p className="mt-4 max-w-sm text-sm leading-6 text-white/85 sm:text-base">
            Upgrade your phone, laptop and accessories with the latest
            electronics.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onShopNow}
              className="group flex items-center gap-2 rounded-full bg-[#D95103] px-6 py-3 text-sm font-bold shadow-md transition hover:bg-[#b94502] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Shop now
              <FaLongArrowAltRight
                size={16}
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>

            <p className="flex items-center gap-1.5 text-sm text-orange-200">
              <MdOutlineLocalOffer size={18} />
              Limited time offer
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="relative flex items-center justify-center">
          <div className="absolute aspect-square w-3/4 rounded-full bg-white/15 blur-3xl" />
          <img
            src={heroimg}
            alt="Smartphone, laptop, earbuds and smartwatch"
            className="relative max-h-64 w-full max-w-md object-contain drop-shadow-2xl sm:max-h-80"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
