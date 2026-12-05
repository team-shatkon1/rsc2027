import React from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { REGISTRATION_FEES, SYMPOSIUM_INFO } from "../constants";

const RegistrationFees = () => {
    const { poster, ips, workshop } = REGISTRATION_FEES;

    const plans = [
        {
            ...poster,
            popular: false,
            isFreeForWCE: true,
        },
        {
            ...ips,
            popular: false,
            isFreeForWCE: true,
        },
        {
            ...workshop,
            popular: true,
            isFreeForWCE: false,
        },
    ];

    return (
        <section id="registration-fees" data-aos="fade-up" className="mx-auto px-6 sm:px-4 pt-24 mt-6 w-full lg:w-[85%]">
            <div className="text-center mb-12">
                <span className="text-blue-700 font-bold tracking-wider uppercase text-xs bg-blue-100 px-3.5 py-1 rounded-full">
                    Registration Tracks • Opens {SYMPOSIUM_INFO.registrationStartDisplay}
                </span>
                <h2 className="text-4xl sm:text-5xl leading-snug text-center text-black font-bold mt-3 mb-2 uppercase">
                    Registration Fees
                </h2>
                <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                    Free registration for Poster Presentation and Innovative Project Showcasing applies exclusively to{" "}
                    <strong className="text-emerald-700">Walchand College of Engineering (WCE)</strong> students.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`relative rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between transition-all duration-300 ${
                            plan.popular
                                ? "bg-white/80 border-2 border-indigo-500 shadow-lg"
                                : "bg-white/60 border border-gray-200 shadow-sm hover:shadow-md"
                        }`}
                    >
                        {plan.popular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[11px] font-bold uppercase tracking-wider py-1 px-3.5 rounded-full shadow whitespace-nowrap">
                                Includes 1-on-1 Mentoring
                            </div>
                        )}

                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{plan.title}</h3>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">
                                {plan.target}
                            </p>

                            {plan.isFreeForWCE ? (
                                <div className="space-y-3 mb-6">
                                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                                            WCE Students Only
                                        </div>
                                        <div className="text-2xl font-extrabold text-emerald-800 mt-0.5">
                                            {plan.wceFee}
                                        </div>
                                    </div>
                                    <div className="bg-gray-50/90 p-3.5 rounded-xl border border-gray-200 text-center">
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                                            Students from Other Institutes ({plan.feeBasis})
                                        </div>
                                        <div className="text-sm font-bold text-gray-900">
                                            Regular Registration — <span className="text-blue-700 text-base">{plan.regularFee}</span>
                                        </div>
                                        <div className="text-xs text-gray-600 mt-1">
                                            Late Registration — <span className="font-semibold text-gray-900">{plan.lateFee}</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-gray-50/90 p-4 rounded-xl border border-gray-200 mb-6 text-center">
                                    <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mb-1">
                                        Early Bird Registration
                                    </div>
                                    <div className="text-3xl font-extrabold text-gray-900">{plan.earlyBirdFee}</div>
                                    <div className="text-xs text-gray-600 mt-2">
                                        Late Registration — <span className="font-semibold text-gray-900">{plan.lateFee}</span>
                                    </div>
                                </div>
                            )}

                            <ul className="space-y-3 mb-6 text-sm text-gray-700">
                                {plan.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <FaCheck className="text-green-600 mt-1 flex-shrink-0" size={12} />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Link
                            to={plan.link}
                            className={`w-full py-2.5 px-4 rounded-xl text-center font-bold text-sm transition-all duration-200 ${
                                plan.popular
                                    ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow"
                                    : "bg-gradient-to-r from-[#90d8f7] to-[#fcb2e7] text-gray-900 hover:opacity-90"
                            }`}
                        >
                            Register Now
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RegistrationFees;
