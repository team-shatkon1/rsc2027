import React from "react";
import Countdown from "./Countdown";
import { SYMPOSIUM_INFO } from "../constants";

const Header = () => {
    return (
        <section id='hero' data-aos='fade-in' className="relative z-10 flex flex-col justify-center items-center gap-4 sm:gap-5 w-full max-w-6xl mx-auto px-4 pt-24 pb-8 text-black">
            <div className="flex flex-col items-center text-center w-full">
                <span className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-blue-200 mb-2 sm:mb-3">
                    Walchand College of Engineering, Sangli
                </span>
                <span
                    id="main_title"
                    className="text-transparent flex flex-col text-center text-3xl pb-2 sm:pb-4 sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold bg-gradient-to-r from-[#ffc4eb] to-[#c5eeff] bg-clip-text"
                >
                    <span className="leading-snug">9th Research Symposium On</span>
                    <span className="leading-snug">Computing (RSC 2027)</span>
                </span>
                <div
                    id="year"
                    className="text-xl sm:text-2xl font-black lg:text-4xl text-white tracking-wider"
                >
                    {SYMPOSIUM_INFO.shortDateLabel}
                </div>
                <div
                    id="tagline"
                    className="text-sm sm:text-xl lg:text-2xl mt-2 sm:mt-3 font-extrabold text-blue-100 tracking-wide"
                >
                    INNOVATE | PRESENT | INSPIRE
                </div>
                <p className="mt-3 sm:mt-4 text-xs sm:text-base font-medium text-gray-200 text-center max-w-2xl leading-relaxed">
                    A three-day premier academic symposium featuring a dedicated Ph.D. Research Workshop with four research problem-solving sessions and 30-minute one-on-one domain expert mentoring, alongside postgraduate research posters and undergraduate innovative prototypes.
                </p>

                {/* Direct Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-4 sm:mt-5 z-10">
                    <a
                        href="#registration-fees"
                        className="px-6 py-3 bg-gradient-to-r from-[#ffc4eb] to-[#c5eeff] text-gray-900 font-extrabold rounded-full text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                    >
                        Register for Tracks →
                    </a>
                    <a
                        href="#programme"
                        className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-bold rounded-full text-sm sm:text-base border border-white/40 backdrop-blur-md transition-all"
                    >
                        View 3-Day Programme
                    </a>
                </div>
            </div>
            <Countdown />
        </section>
    );
};

export default Header;
