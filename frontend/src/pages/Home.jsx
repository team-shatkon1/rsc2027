import React from "react";
import About from "../components/About";
import Organizers from "../components/Organizers";
import Header from "../components/Header";
import Contact from "../components/Contact.jsx";
import Patrons from "../components/Patrons.jsx";
import OrganizingCommittee from "../components/OrganizingCommittee.jsx";
import AdvisoryCommittee from "../components/AdvisoryCommittee.jsx";
import ChairCoordinator from "../components/ChairCoordinator.jsx";
import ImportantDates from "../components/ImportantDates.jsx";
import ThreeDayProgramme from "../components/ThreeDayProgramme.jsx";
import RegistrationFees from "../components/RegistrationFees.jsx";
import SubmissionGuidelines from "../components/SubmissionGuidelines.jsx";

const Home = () => {
	return (
		<div className="font-jakarta min-h-screen w-full pb-5">
			<div className="relative z-0 w-full min-h-screen flex items-center justify-center overflow-hidden">
				<video
					autoPlay
					loop
					muted
					id='video-section'
					className="absolute inset-0 w-full h-full object-cover -z-20"
				>
					<source src="https://res.cloudinary.com/wceacmsc/video/upload/v1738178843/hero_video_final_vuo03a.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>
				<div className="absolute inset-0 w-full h-full bg-black bg-opacity-[0.7] -z-10"></div>
				<Header />
			</div>

			{/* Section Flow */}
			<About />
			<ThreeDayProgramme />
			<RegistrationFees />
			<ImportantDates />
			<Patrons />
			<Organizers />
			<ChairCoordinator />
			<OrganizingCommittee />
			<AdvisoryCommittee />
			<SubmissionGuidelines />
			<Contact />
		</div>
	);
};

export default Home;
