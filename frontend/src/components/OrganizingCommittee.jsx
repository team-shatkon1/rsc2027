import React from "react";
import { COMMITTEES } from "../constants";
import CommitteeCard, { CommitteeSectionHeader } from "./CommitteeCard";

const OrganizingCommittee = () => {
    return (
        <section
            data-aos="fade-up"
            className="flex flex-col items-center justify-center pt-24 mt-6 px-6 mx-auto container w-full lg:w-[85%]"
            id="organizing-committee"
        >
            <CommitteeSectionHeader badge="Execution Team" title="Organizing Committee" />
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {COMMITTEES.organizing.map((person, index) => {
                    const isLoneLastLg =
                        index === COMMITTEES.organizing.length - 1 &&
                        COMMITTEES.organizing.length % 3 === 1;
                    return (
                        <div key={person.id} className={isLoneLastLg ? "lg:col-start-2 h-full" : "h-full"}>
                            <CommitteeCard
                                name={person.name}
                                post={person.post}
                                info={person.info}
                            />
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default OrganizingCommittee;
