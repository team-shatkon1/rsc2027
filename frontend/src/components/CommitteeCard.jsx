import React from "react";

export const CommitteeSectionHeader = ({ badge, title }) => (
    <div className="flex flex-col items-center text-center mb-10">
        {badge && (
            <span className="text-blue-600 font-bold tracking-wider uppercase text-xs sm:text-sm bg-blue-100 px-4 py-1 rounded-full mb-3">
                {badge}
            </span>
        )}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-center text-gray-900 font-bold uppercase font-jakarta">
            {title}
        </h2>
    </div>
);

export const CommitteeRoleHeading = ({ title }) => (
    <h3 className="text-2xl sm:text-3xl leading-tight text-center text-gray-900 font-bold mb-4 uppercase tracking-wide font-jakarta">
        {title}
    </h3>
);

const CommitteeCard = ({ name, post, info }) => {
    return (
        <div
            className="p-5 sm:p-6 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-center gap-1.5 text-center font-jakarta h-full"
            data-aos="zoom-out-up"
        >
            <p className="text-blue-700 text-lg font-bold leading-snug break-words m-0">
                {name}
            </p>
            {post && (
                <p className="text-sm font-semibold text-gray-800 leading-snug break-words m-0">
                    {post}
                </p>
            )}
            {info && (
                <p className="text-xs font-medium text-gray-600 leading-snug break-words m-0">
                    {info}
                </p>
            )}
        </div>
    );
};

export default CommitteeCard;
