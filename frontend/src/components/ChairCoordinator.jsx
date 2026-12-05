import React from "react";
import { COMMITTEES } from "../constants";
import CommitteeCard, { CommitteeSectionHeader } from "./CommitteeCard";

const ChairCoordinator = () => {
    return (
        <>
            <section
                data-aos="fade-up"
                className="flex flex-col items-center justify-center pt-24 mt-6 px-6 mx-auto container w-full lg:w-[85%]"
                id="chair"
            >
                <CommitteeSectionHeader title="Chair" />
                <div className="w-full max-w-md mx-auto">
                    <CommitteeCard
                        name={COMMITTEES.chair.name}
                        post={COMMITTEES.chair.post}
                        info={COMMITTEES.chair.info}
                    />
                </div>
            </section>

            <section
                data-aos="fade-up"
                className="flex flex-col items-center justify-center pt-24 mt-6 px-6 mx-auto container w-full lg:w-[85%]"
                id="coordinator"
            >
                <CommitteeSectionHeader title="Coordinator" />
                <div className="w-full max-w-md mx-auto">
                    <CommitteeCard
                        name={COMMITTEES.coordinator.name}
                        post={COMMITTEES.coordinator.post}
                        info={COMMITTEES.coordinator.info}
                    />
                </div>
            </section>
        </>
    );
};

export default ChairCoordinator;
