import React from "react";
import { COMMITTEES } from "../constants";
import CommitteeCard, { CommitteeSectionHeader } from "./CommitteeCard";

const AdvisoryCommittee = () => {
    return (
        <section
            data-aos="fade-up"
            className="flex flex-col items-center justify-center pt-24 mt-6 px-6 mx-auto container w-full lg:w-[85%]"
            id="advisory-committee"
        >
            <CommitteeSectionHeader
                badge="Academic & Industry Mentorship"
                title="Advisory Committee"
            />
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {COMMITTEES.advisory.map((person) => (
                    <CommitteeCard
                        key={person.id}
                        name={person.name}
                        post={person.post}
                        info={person.info}
                    />
                ))}
            </div>
        </section>
    );
};

export default AdvisoryCommittee;
