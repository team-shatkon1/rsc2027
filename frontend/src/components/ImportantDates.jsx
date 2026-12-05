import { FaRegCalendarAlt } from "react-icons/fa";
import { IMPORTANT_DATES } from "../constants";

const ImportantDates = () => {
    return (
        <div id="dates" className="mx-auto px-6 pt-24 mt-6 w-full lg:w-[85%]">
            <div data-aos='fade-up' className="text-center mb-10">
                <h1 className="text-4xl sm:text-5xl leading-snug text-center text-black font-bold mt-3 mb-2 uppercase">
                    Important Dates
                </h1>
            </div>

            <div data-aos="zoom-out-up" className="relative flex flex-col gap-4 mx-auto max-w-3xl">
                {IMPORTANT_DATES.map((event, index) => (
                    <div
                        key={index}
                        className="flex items-center bg-white/70 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all"
                    >
                        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-3 rounded-xl flex-shrink-0 shadow">
                            <FaRegCalendarAlt size={22} />
                        </div>
                        <div className="ml-4 flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-blue-700">{index + 1}.</span>
                                <h3 className="text-sm sm:text-base font-bold text-gray-900 m-0">{event.title}</h3>
                            </div>
                            <p className="text-blue-700 font-semibold text-sm sm:text-base m-0">{event.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImportantDates;
