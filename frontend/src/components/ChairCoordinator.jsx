import React from "react";
import { COMMITTEES } from "../constants";
import CommitteeCard, { CommitteeRoleHeading } from "./CommitteeCard";

const ChairCoordinator = () => {
    return (
        <section
            data-aos="fade-up"
            className="flex flex-col items-center justify-center pt-16 mt-4 px-6 mx-auto container w-full lg:w-[85%]"
            id="chair-coordinator"
        >
            <div className="w-full lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
                <div className="flex flex-col" data-aos="zoom-out-up">
                    <CommitteeRoleHeading title="Chair" />
                    <CommitteeCard
                        name={COMMITTEES.chair.name}
                        post={COMMITTEES.chair.post}
                        info={COMMITTEES.chair.info}
                    />
                </div>
                <div className="flex flex-col" data-aos="zoom-out-up">
                    <CommitteeRoleHeading title="Coordinator" />
                    <CommitteeCard
                        name={COMMITTEES.coordinator.name}
                        post={COMMITTEES.coordinator.post}
                        info={COMMITTEES.coordinator.info}
                    />
                </div>
            </div>
        </section>
    );
};

export default ChairCoordinator;
