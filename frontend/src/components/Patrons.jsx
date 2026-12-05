import React from "react";
import { COMMITTEES } from "../constants";
import CommitteeCard, { CommitteeSectionHeader } from "./CommitteeCard";

const Patrons = () => {
    return (
        <section
            data-aos="fade-up"
            className="flex flex-col items-center justify-center pt-24 mt-6 px-6 mx-auto container w-full lg:w-[85%]"
            id="patrons"
        >
            <CommitteeSectionHeader badge="Leadership" title="Patrons" />
            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
                {COMMITTEES.patrons.map((person) => (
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

export default Patrons;
