import React from "react";
import { Link } from "react-router-dom";
import {
    FaUserCheck,
    FaLayerGroup,
    FaUserTie,
    FaFileAlt,
    FaComments,
    FaRoad,
    FaCheckCircle,
    FaArrowLeft,
} from "react-icons/fa";
import { DAY1_WORKSHOP_SESSIONS, REGISTRATION_FEES, ABSTRACT_PUBLICATION_NOTICE } from "../constants";

const PhDWorkshopDetails = () => {
    const workshopFees = REGISTRATION_FEES.workshop;
    const keyAreas = [
        {
            num: "01",
            title: "Problem Statement",
            desc: "How to identify a meaningful research problem and formulate it in a generalizable manner rather than keeping it narrowly scoped.",
        },
        {
            num: "02",
            title: "Research Objectives",
            desc: "How to define clear objectives, conduct a critical literature review, and identify suitable AI tools to support literature analysis and objective formulation.",
        },
        {
            num: "03",
            title: "Methodology",
            desc: "In simple terms, how you shall proceed with your work—selecting and structuring appropriate approaches, algorithms, and optimization strategies.",
        },
        {
            num: "04",
            title: "Validation",
            desc: "How candidates can rigorously validate their work and assess the credibility of results, particularly when they do not have regular access to their mentors.",
        },
    ];

    const steps = [
        {
            num: "1",
            icon: <FaFileAlt className="text-blue-600" size={18} />,
            title: "Abstract Submission",
            desc: "Participants provide a concise description of their research topic, problem, objectives, current approach, progress, and the specific challenge they want to discuss.",
        },
        {
            num: "2",
            icon: <FaLayerGroup className="text-blue-600" size={18} />,
            title: "Domain Categorisation",
            desc: "Submissions are reviewed and grouped by relevant research area across computing and allied disciplines such as HPC, CV, and DS.",
        },
        {
            num: "3",
            icon: <FaUserTie className="text-blue-600" size={18} />,
            title: "Expert Matching",
            desc: "Organisers identify an available expert whose domain knowledge aligns with the participant's research topic.",
        },
        {
            num: "4",
            icon: <FaUserCheck className="text-blue-600" size={18} />,
            title: "Advance Review",
            desc: "The abstract is shared with the matched expert before the session, where scheduling arrangements permit.",
        },
        {
            num: "5",
            icon: <FaComments className="text-blue-600" size={18} />,
            title: "Individual Consultation",
            desc: "In the final two sessions of Day 2, each scheduled participant receives a dedicated 30-minute one-on-one consultation with their domain expert.",
        },
        {
            num: "6",
            icon: <FaRoad className="text-blue-600" size={18} />,
            title: "Actionable Next Steps",
            desc: "Participants use the discussion to clarify possible approaches, identify unresolved questions, and plan practical next steps.",
        },
    ];

    const discussionPoints = [
        "Whether the research problem and its contribution are sufficiently clear",
        "How to strengthen the research gap, objectives, or critical literature review",
        "Whether the selected methodology or algorithm fits the problem",
        "How to approach an unresolved technical or experimental bottleneck",
        "How to validate findings and assess the credibility of results",
        "Which next steps, alternatives, or questions deserve further investigation",
    ];

    return (
        <div className="w-full px-6 lg:w-[85%] mt-24 mb-16 lg:mx-auto flex flex-col gap-8 font-jakarta">
            {/* Top Navigation Back Link */}
            <div>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900 transition-colors"
                >
                    <FaArrowLeft size={12} /> Back to Home
                </Link>
            </div>

            {/* Header & Overview */}
            <div className="bg-white/75 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
                    Ph.D. Research Workshop • Days 1 &amp; 2 (18th &amp; 19th March 2027)
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                    Workshop Structure &amp; One-on-One Expert Mentoring
                </h1>
                <p className="text-base text-gray-700 leading-relaxed mb-4 text-justify sm:text-left">
                    The workshops are intended for Ph.D. research candidates and researchers shaping their doctoral work. Across both workshop days, participants attend several structured sessions covering the complete progression of a research study—from formulating a generalizable problem statement and using AI tools for literature review and objectives, to planning methodology (how you shall proceed with your work) and validating results.
                </p>
                <p className="text-base text-gray-700 leading-relaxed mb-4 text-justify sm:text-left">
                    On the second workshop day (Day 2), the <strong>final two sessions</strong> are dedicated to <strong>one-to-one guidance</strong> tailored to participants&apos; research domains, such as High Performance Computing (HPC), Computer Vision (CV), Data Science (DS), and allied computing areas.
                </p>
                <div className="pt-4 border-t border-gray-200 space-y-2">
                    <p className="text-sm font-semibold text-gray-900 m-0">
                        Registration Fee: Early Bird {workshopFees.earlyBirdFee} | Late Registration {workshopFees.lateFee} — Includes: {workshopFees.includes}
                    </p>
                    <p className="text-sm font-bold text-gray-900 m-0">
                        {ABSTRACT_PUBLICATION_NOTICE}
                    </p>
                </div>
            </div>

            {/* Four Key Areas & Research Flow */}
            <div className="bg-white/75 backdrop-blur-md rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-sm">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    Four Key Areas of Guidance
                </h2>
                <p className="text-sm sm:text-base text-gray-600 mb-6">
                    The workshop guides candidates step-by-step through four essential stages of doctoral research:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                    {keyAreas.map((area) => (
                        <div
                            key={area.num}
                            className="p-5 rounded-xl bg-gray-50/90 border border-gray-200 flex flex-col gap-2"
                        >
                            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                                Area {area.num}
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 m-0">{area.title}</h3>
                            <p className="text-sm text-gray-700 leading-relaxed m-0 text-justify sm:text-left">
                                {area.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Why 1-on-1 Mentoring Matters */}
                <div className="p-5 sm:p-6 rounded-xl bg-blue-50/70 border border-blue-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                        Why Dedicated 30-Minute One-on-One Mentoring?
                    </h3>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3 text-justify sm:text-left">
                        During doctoral research, scholars begin by choosing a problem statement, generalizing it, defining objectives with the help of AI-assisted literature tools, and designing a clear methodology. However, when advancing through methodology and especially validation, Ph.D. candidates and their mentors or guides are often located at different universities or colleges.
                    </p>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed m-0 text-justify sm:text-left">
                        Because of this separation, candidates often lack continuous guidance and regular face-to-face opportunities to resolve technical bottlenecks. To bridge this gap, RSC 2027 provides each participant with a focused <strong>30-minute one-on-one session</strong> during the final two sessions of Day 2 with an expert matched to their domain.
                    </p>
                </div>

                {/* Day 1 Four Sessions */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        Day 1 • 18th March — Research Problem-Solving Sessions
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700 p-0 m-0">
                        {DAY1_WORKSHOP_SESSIONS.map((item) => (
                            <li
                                key={item.session}
                                className="p-4 rounded-xl bg-white/80 border border-gray-200 flex items-start gap-2.5"
                            >
                                <span className="text-blue-700 font-bold flex-shrink-0">{item.session}:</span>
                                <span>{item.title}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Day 2 Signature Feature & Mentoring Process */}
            <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-blue-900/50">
                <div className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-3">
                    Day 2 Signature Feature
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-3">
                    Dedicated 30-Minute, One-on-One Mentoring
                </h2>

                <p className="text-xl sm:text-2xl font-medium text-blue-200 italic mb-6">
                    Your Research. Your Challenge. Your Expert.
                </p>

                <p className="text-base text-gray-300 max-w-3xl leading-relaxed mb-8 text-justify sm:text-left">
                    In a conventional workshop, most participants receive general advice. At RSC 2027, the mentoring model is tailored to the participant&apos;s submitted research abstract and domain. This gives participants a dedicated opportunity to discuss their own work with a domain-matched expert, rather than relying only on general examples.
                </p>

                {/* Core Message Callout */}
                <div className="bg-white/10 backdrop-blur-md border-l-4 border-blue-400 rounded-r-2xl p-5 mb-10 max-w-2xl">
                    <div className="text-xs uppercase font-bold text-blue-300 tracking-wider mb-1">
                        Core Objective
                    </div>
                    <div className="text-lg sm:text-xl font-semibold text-white leading-snug">
                        &quot;Participants do not just learn about research; they get an opportunity to receive guidance on their own research.&quot;
                    </div>
                </div>

                {/* Mentoring Process Grid */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                    How the Mentoring Process Works
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                    {steps.map((st) => (
                        <div
                            key={st.num}
                            className="bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 rounded-xl p-5 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                                        {st.icon}
                                    </div>
                                    <span className="text-xs font-bold text-blue-300">
                                        Step {st.num}
                                    </span>
                                </div>
                                <h4 className="font-bold text-base text-white mb-1.5">{st.title}</h4>
                                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{st.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* What Participants Can Discuss */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                    <h4 className="text-lg font-bold text-white mb-4">
                        What Participants Can Discuss
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {discussionPoints.map((point, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-200">
                                <FaCheckCircle className="text-emerald-400 mt-1 flex-shrink-0" size={14} />
                                <span>{point}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <div className="text-xs sm:text-sm text-gray-300 text-center sm:text-left">
                        Advance abstract submission enables domain-based expert matching and review.
                    </div>
                    <Link
                        to="/phd-workshop"
                        className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-blue-200 via-indigo-100 to-pink-200 hover:from-blue-100 hover:to-pink-100 rounded-xl shadow-md transition-all duration-200"
                    >
                        Register for Ph.D. Workshop
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PhDWorkshopDetails;
