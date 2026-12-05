import Countdown from "./Countdown";
import { SYMPOSIUM_INFO } from "../constants";

const Header = () => {
    return (
        <section
            id="hero"
            className="flex flex-col min-h-[90vh] justify-center items-center gap-8 h-auto w-full lg:w-[85%] mx-auto px-4 pb-10 pt-24 text-black"
        >
            <div className="flex flex-col items-center text-center max-w-4xl">
                <p className="hero-enter text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-blue-100/90 mb-3 m-0">
                    Walchand College of Engineering, Sangli
                </p>
                <h1
                    id="main_title"
                    className="hero-enter hero-enter-delay-1 text-transparent flex flex-col text-center text-4xl pb-3 sm:pb-5 sm:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-[#ffc4eb] to-[#c5eeff] bg-clip-text"
                >
                    <span className="leading-tight">9th Research Symposium On</span>
                    <span className="leading-tight">Computing (RSC 2027)</span>
                </h1>
                <div
                    id="year"
                    className="hero-enter hero-enter-delay-2 text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-wider"
                >
                    {SYMPOSIUM_INFO.shortDateLabel}
                </div>
                <div
                    id="tagline"
                    className="hero-enter hero-enter-delay-2 text-sm sm:text-lg lg:text-xl mt-3 font-bold text-blue-100/95 tracking-widest"
                >
                    INNOVATE | PRESENT | INSPIRE
                </div>
                <p className="hero-enter hero-enter-delay-3 mt-4 text-sm sm:text-base font-medium text-gray-200 text-center max-w-2xl leading-relaxed">
                    A three-day academic symposium organized to advance computing research—combining a dedicated Ph.D. Research Workshop with four research problem-solving sessions and one-on-one domain expert mentoring, alongside postgraduate research posters and undergraduate innovative prototypes.
                </p>

                {/* Primary Calls to Action */}
                <div className="hero-enter hero-enter-delay-4 flex flex-wrap items-center justify-center gap-3.5 mt-7 z-10">
                    <a
                        href="#registration-fees"
                        className="rsc-btn px-6 py-3 bg-gradient-to-r from-[#ffc4eb] to-[#c5eeff] text-gray-900 font-extrabold rounded-full text-sm sm:text-base shadow-md hover:shadow-lg hover:opacity-95"
                    >
                        Register for Tracks →
                    </a>
                    <a
                        href="#programme"
                        className="rsc-btn px-6 py-3 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-full text-sm sm:text-base border border-white/35 backdrop-blur-md"
                    >
                        View 3-Day Programme
                    </a>
                </div>
            </div>
            <div className="hero-enter hero-enter-delay-4 w-full flex justify-center">
                <Countdown />
            </div>
        </section>
    );
};

export default Header;
