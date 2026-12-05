import { Link } from "react-router-dom";
import { DAY1_WORKSHOP_SESSIONS } from "../constants";

const ThreeDayProgramme = () => {
    return (
        <section id="programme" data-aos="fade-up" className="mx-auto px-6 sm:px-4 pt-24 mt-6 w-full lg:w-[85%]">
            <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-center text-gray-900 font-bold mb-3 uppercase">
                    Three-Day Programme
                </h2>
                <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
                    <strong>18, 19 &amp; 20 March 2027</strong> — Days 1 and 2 form the{" "}
                    <strong>Ph.D. Research Workshop</strong>, and Day 3 hosts the{" "}
                    <strong>Poster &amp; Project Showcase</strong>.
                </p>
            </div>

            {/* Shared Workshop Introduction (Days 1 & 2) */}
            <div className="mb-8 bg-white/70 backdrop-blur-md border border-gray-200/80 rounded-2xl px-6 py-5 max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1 m-0">
                            Day 1 &amp; Day 2 • Ph.D. Research Workshop
                        </p>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 m-0">
                            Beyond Lectures. Into Your Research.
                        </h3>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed md:max-w-2xl m-0">
                        A hands-on workshop helping research scholars tackle real-world challenges, refine research problems, explore effective methodologies and validate their findings. Gain practical insights to overcome research bottlenecks and move forward with clarity.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {/* Day 1 — Research Problem-Solving */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="0"
                    className="rsc-card-interactive bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-4">
                            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-700">
                                Day 1
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-gray-600">
                                18 March 2027
                            </span>
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1 m-0">
                            Ph.D. Research Workshop
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            Research Problem-Solving
                        </h3>

                        <ol className="space-y-3 text-sm text-gray-700 m-0 p-0">
                            {DAY1_WORKSHOP_SESSIONS.map((item) => (
                                <li
                                    key={item.session}
                                    className="p-3 rounded-xl bg-gray-50/90 border border-gray-200/70"
                                >
                                    <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-0.5">
                                        {item.session}
                                    </div>
                                    <div className="text-sm text-gray-800 leading-snug font-medium">
                                        {item.title}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>

                {/* Day 2 — One-on-One Expert Mentoring */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="70"
                    className="rsc-card-interactive bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-4">
                            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-700">
                                Day 2
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-gray-600">
                                19 March 2027
                            </span>
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1 m-0">
                            Ph.D. Research Workshop
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                            One-on-One Expert Mentoring
                        </h3>
                        <p className="text-sm font-semibold text-blue-800 mb-3">
                            Your Research. Your Challenge. Your Expert.
                        </p>

                        <p className="text-sm text-gray-700 leading-relaxed mb-4">
                            Get a dedicated 30-minute, one-on-one session with an expert matched to your research domain.
                        </p>

                        <ul className="space-y-2.5 text-sm text-gray-700 mb-4 m-0 p-0">
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>
                                    <strong className="text-gray-900">Discuss Your Research:</strong> Bring your abstract and real research bottlenecks.
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>
                                    <strong className="text-gray-900">Get Personalized Guidance:</strong> Receive feedback tailored to your research problem.
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 font-bold">•</span>
                                <span>
                                    <strong className="text-gray-900">Find Your Next Steps:</strong> Explore solutions to methodological difficulties and unresolved questions.
                                </span>
                            </li>
                        </ul>

                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            Advance abstract submission enables domain-based expert matching and review.
                        </p>
                    </div>

                    <div className="pt-3 border-t border-gray-200/80">
                        <p className="text-sm font-semibold text-gray-900 italic m-0">
                            Not just learning about research. Getting guidance on your own research.
                        </p>
                    </div>
                </div>

                {/* Day 3 — Poster & Project Showcase */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="140"
                    className="rsc-card-interactive bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-4">
                            <span className="text-sm font-extrabold uppercase tracking-wider text-blue-700">
                                Day 3
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-gray-600">
                                20 March 2027
                            </span>
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1 m-0">
                            Showcase Track
                        </p>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            Poster &amp; Project Showcase
                        </h3>

                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-gray-50/90 border border-gray-200/70">
                                <h4 className="text-base font-bold text-gray-900 mb-1">
                                    Poster Presentation
                                </h4>
                                <p className="text-sm text-gray-700 leading-relaxed m-0">
                                    Showcase research work by postgraduate (PG) students.
                                </p>
                            </div>

                            <div className="p-4 rounded-xl bg-gray-50/90 border border-gray-200/70">
                                <h4 className="text-base font-bold text-gray-900 mb-1">
                                    Innovative Project Showcasing
                                </h4>
                                <p className="text-sm text-gray-700 leading-relaxed m-0">
                                    Present innovative projects by undergraduate (UG) teams, with a maximum of three members.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-200/80 flex gap-2.5">
                        <Link
                            to="/posterpresentation"
                            className="rsc-btn flex-1 text-center py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl bg-gray-900 text-white hover:bg-gray-800"
                        >
                            Poster (PG)
                        </Link>
                        <Link
                            to="/ips"
                            className="rsc-btn flex-1 text-center py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl bg-white text-gray-900 border border-gray-300 hover:bg-gray-50"
                        >
                            IPS (UG)
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ThreeDayProgramme;
