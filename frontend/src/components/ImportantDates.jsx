import { FaRegCalendarAlt } from "react-icons/fa";
import { IMPORTANT_DATES } from "../constants";

const ImportantDates = () => {
    return (
        <div id="dates" className="mx-auto px-6 pt-24 mt-6 w-full lg:w-[85%]">
            <div data-aos="fade-up" className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-center text-gray-900 font-bold mb-2 uppercase">
                    Important Dates
                </h2>
            </div>

            <div data-aos="fade-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto max-w-5xl">
                {IMPORTANT_DATES.map((event, index) => (
                    <div
                        key={index}
                        className="flex items-center bg-white/75 backdrop-blur-md rounded-2xl p-4 border border-gray-200/90 shadow-sm"
                    >
                        <div className="bg-blue-700 text-white p-3 rounded-xl flex-shrink-0">
                            <FaRegCalendarAlt size={20} />
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-sm font-bold text-gray-900 m-0">{event.title}</h3>
                            <p className="text-blue-700 font-semibold text-sm mt-0.5 m-0">{event.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImportantDates;
