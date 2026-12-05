import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { REGISTRATION_FEES } from "../constants";

const RegistrationFees = () => {
    const { poster, ips, workshop } = REGISTRATION_FEES;

    const plans = [
        {
            ...poster,
            isFreeForWCE: true,
        },
        {
            ...ips,
            isFreeForWCE: true,
        },
        {
            ...workshop,
            isFreeForWCE: false,
        },
    ];

    return (
        <section id="registration-fees" data-aos="fade-up" className="mx-auto px-6 sm:px-4 pt-24 mt-6 w-full lg:w-[85%]">
            <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-center text-gray-900 font-bold mb-3 uppercase">
                    Registration Fees
                </h2>
                <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
                    Free registration for Poster Presentation and Innovative Project Showcasing applies exclusively to{" "}
                    <strong className="text-emerald-800 font-bold">Walchand College of Engineering (WCE)</strong> students.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {plans.map((plan, index) => (
                    <div
                        key={plan.id}
                        data-aos="fade-up"
                        data-aos-delay={index * 70}
                        className="rsc-card-interactive rounded-2xl p-6 bg-white/75 backdrop-blur-md border border-gray-200/90 shadow-sm hover:shadow-md flex flex-col justify-between"
                    >
                        <div>
                            <div className="mb-5">
                                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                                    {plan.title}
                                </h3>
                                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide m-0">
                                    {plan.target}
                                </p>
                            </div>

                            {plan.isFreeForWCE ? (
                                <div className="space-y-3 mb-6">
                                    <div className="bg-emerald-50/90 border border-emerald-200 rounded-xl p-3.5 text-center">
                                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                                            WCE Students Only
                                        </div>
                                        <div className="text-2xl font-extrabold text-emerald-900 mt-0.5">
                                            {plan.wceFee}
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/90 p-3.5 rounded-xl border border-gray-200 text-center">
                                        <div className="text-xs font-semibold text-gray-600 mb-1.5">
                                            Students from Other Institutes ({plan.feeBasis})
                                        </div>
                                        <div className="text-sm font-bold text-gray-900">
                                            Regular Registration — <span className="text-blue-700">{plan.regularFee}</span>
                                        </div>
                                        <div className="text-xs text-gray-700 mt-1">
                                            Late Registration — <span className="font-bold text-gray-900">{plan.lateFee}</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3 mb-6">
                                    <div className="bg-gray-50/90 p-4 rounded-xl border border-gray-200 text-center">
                                        <div className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1">
                                            Early Bird Registration
                                        </div>
                                        <div className="text-3xl font-extrabold text-gray-900">
                                            {plan.earlyBirdFee}
                                        </div>
                                        <div className="text-xs text-gray-700 mt-2">
                                            Late Registration — <span className="font-bold text-gray-900">{plan.lateFee}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <ul className="space-y-2.5 mb-6 text-sm text-gray-700 p-0">
                                {plan.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <FaCheck className="text-emerald-600 mt-1 flex-shrink-0" size={12} />
                                        <span className="leading-snug">{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Link
                            to={plan.link}
                            className="rsc-btn w-full py-2.5 px-4 rounded-xl text-center font-bold text-sm bg-gray-900 text-white hover:bg-gray-800"
                        >
                            {plan.ctaText}
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RegistrationFees;
