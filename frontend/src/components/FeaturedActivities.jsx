import { Link } from "react-router-dom";
import { TRACK_ACTIVITIES, FEATURE_FLAGS } from "../constants";

const FeaturedActivities = () => {
    const visibleTracks = TRACK_ACTIVITIES.filter(
        (track) => track.id !== "hackathon" || FEATURE_FLAGS.enableHackathon
    );

    return (
        <section id="activities" data-aos="fade-up" className="mx-auto px-6 sm:px-4 pt-24 mt-6 w-full lg:w-[85%]">
            <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-center text-gray-900 font-bold mb-3 uppercase">
                    Symposium Tracks
                </h2>
                <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                    Three dedicated tracks designed to support doctoral research, academic inquiry, and technical innovation.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto">
                {visibleTracks.map((topic, index) => (
                    <div
                        key={topic.id}
                        data-aos="fade-up"
                        data-aos-delay={index * 70}
                        className="rsc-card-interactive justify-between bg-white/75 backdrop-blur-md rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md flex flex-col p-6"
                    >
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center p-2 flex-shrink-0">
                                    <img src={topic.logo} className="w-full h-full object-contain" alt={topic.title} />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug m-0">
                                        {topic.title}
                                    </h3>
                                    <div className="text-xs text-gray-500 font-semibold mt-0.5">{topic.subtitle}</div>
                                </div>
                            </div>

                            <p className="text-gray-700 text-sm leading-relaxed m-0">
                                {topic.description}
                            </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-200/80">
                            <Link
                                to={topic.url}
                                className="rsc-btn inline-flex items-center justify-center w-full px-4 py-2.5 text-sm font-bold rounded-xl bg-gray-900 text-white hover:bg-gray-800"
                            >
                                {topic.ctaText}
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedActivities;
