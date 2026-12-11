import { IoSend } from "react-icons/io5";
import { FaDownload, FaClock } from "react-icons/fa";
import { SUBMISSION_REQUIREMENTS, SUBMISSION_TEMPLATES, ABSTRACT_PUBLICATION_NOTICE } from "../constants";

const SubmissionGuidelines = () => {
    return (
        <section id="guidelines" data-aos='fade-up' className="mx-auto px-6 pt-24 mt-6 w-full lg:w-[85%]">
            <div className="text-center mb-10">
                <h1 className="text-4xl sm:text-5xl leading-snug text-center text-black font-bold mt-3 mb-2 uppercase">
                    Submission Guidelines
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                    Please review the submission requirements and format rules before registering or uploading your documents.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto max-w-5xl">
                {SUBMISSION_REQUIREMENTS.map((guideline, index) => (
                    <div
                        key={index}
                        className="flex items-start bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all"
                    >
                        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-3 rounded-xl flex-shrink-0 mt-0.5 shadow">
                            <IoSend size={20} />
                        </div>
                        <div className="ml-4 text-sm flex flex-col">
                            <span className="font-bold text-gray-900 text-base mb-1">{guideline.title}</span>
                            <span className="text-gray-700 leading-relaxed text-justify">{guideline.content}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Abstract Publication Condition */}
            <div className="mx-auto max-w-5xl mt-6 bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-gray-200 shadow-sm">
                <p className="text-sm sm:text-base font-bold text-gray-900 text-center m-0">
                    {ABSTRACT_PUBLICATION_NOTICE}
                </p>
            </div>

            {/* Official Submission Templates Area */}
            <div className="mx-auto max-w-5xl mt-8 bg-white/75 backdrop-blur-md rounded-2xl p-6 border border-gray-200 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Official Submission Templates</h2>
                        <p className="text-xs sm:text-sm text-gray-600 m-0">
                            All submission templates and formats will be published here for Poster and Project Presentation participants.
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SUBMISSION_TEMPLATES.map((tpl) => (
                        <div
                            key={tpl.id}
                            className="p-4 rounded-xl bg-gray-50/90 border border-gray-200 flex flex-col justify-between gap-3"
                        >
                            <div>
                                <div className="font-bold text-sm text-gray-900">{tpl.label}</div>
                                <p className="text-xs text-gray-600 mt-1 mb-0">{tpl.description}</p>
                            </div>
                            {tpl.available && tpl.url ? (
                                <a
                                    href={tpl.url}
                                    download
                                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                                >
                                    <FaDownload size={12} /> {tpl.label}
                                </a>
                            ) : (
                                <div className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg">
                                    <FaClock size={12} className="flex-shrink-0" />
                                    <span>{tpl.statusNote}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SubmissionGuidelines;
