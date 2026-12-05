import { useState } from "react";

const institutionalTabs = [
	{
		id: "wce",
		label: "About WCE Sangli",
		content:
			"The college is situated midway of Sangli-Miraj road. Initially in 1947, the college made a modest beginning with the name as New Engineering College. As a part of the arrangements, mainly funded by Seth Walchand Hirachand Memorial Trust (WHMT) and the Government, the college has been renamed as Walchand College of Engineering (WCE) from the year 1955. The College became autonomous institute during the year 2007-08. As a part of strategic planning in the college, research and development activities are being strengthened. The college has been recognized for running Ph.D. program under Quality Improvement Program (QIP) & National Doctoral Fellowship (NDF) now renamed as ADF schemes of AICTE. Today, it has more than 3,200 students taking various programs in Engineering and Technology.",
	},
	{
		id: "depts",
		label: "CSE, IT & AI&ML Departments",
		content:
			"Established in 1986, 2001, and 2024, respectively, the CSE, IT, and AI & ML Departments of WCE offer industry-aligned UG and PG programmes. With strong academic foundations and a growing research culture, the departments support doctoral research through Ph.D. programmes and research guidance to Shivaji University scholars. Nearly 95% of faculty members hold or are pursuing Ph.D. degrees. The WCE ACM Student Chapter promotes research and innovation across these disciplines and allied fields.",
	},
	{
		id: "acm",
		label: "WCE ACM Student Chapter",
		content:
			"WCE ACM Student Chapter is an esteemed auxiliary of ACM, dedicated to advancing Computer Science since 2016. As a distinguished technical chapter driven by the CSE department, it fosters co-curricular and research activities including workshops, seminars, and computing symposia—creating a collaborative community of students and researchers passionate about technology and its applications.",
	},
];

const About = () => {
	const [activeTab, setActiveTab] = useState("wce");
	const selectedTab = institutionalTabs.find((tab) => tab.id === activeTab) || institutionalTabs[0];

	return (
		<section data-aos="fade-up" id="about" className="pt-24 mt-4">
			<div className="container w-full lg:w-[85%] mx-auto px-6 sm:px-6 lg:px-8">
				<h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight text-center text-gray-900 font-bold mb-12 uppercase">
					About RSC 2027
				</h2>

				{/* Editorial Primary Overview */}
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
					<div className="lg:col-span-7 space-y-5 border-l-4 border-blue-600 pl-5 sm:pl-7">
						<p className="text-base sm:text-lg text-gray-800 leading-relaxed m-0">
							The 9th Research Symposium on Computing (RSC 2027), organised by the{" "}
							<strong className="font-semibold text-gray-900">WCE ACM Student Chapter</strong> under{" "}
							<strong className="font-semibold text-gray-900">ACM India</strong>, promotes research and innovation in CSE, IT, AI &amp; ML and allied fields.
						</p>
						<p className="text-base sm:text-lg text-gray-800 leading-relaxed m-0">
							Scheduled for <strong className="font-semibold text-blue-800">18th, 19th and 20th March 2027</strong>, RSC provides a platform to showcase research, present innovative projects and engage with experts from academia and industry.
						</p>
						<p className="text-sm text-gray-600 leading-relaxed pt-1 m-0">
							Organised jointly with the Departments of Computer Science &amp; Engineering, Information Technology, and Artificial Intelligence &amp; Machine Learning at Walchand College of Engineering, Sangli.
						</p>
					</div>

					<div className="lg:col-span-5">
						<div className="overflow-hidden rounded-2xl border border-gray-200/80 shadow-sm bg-white/60">
							<img
								className="object-cover w-full h-[250px] sm:h-[300px]"
								src="/wceacmgroup.jpg"
								alt="WCE ACM Student Chapter at Walchand College of Engineering, Sangli"
							/>
						</div>
					</div>
				</div>

				{/* Institutional Context Switcher (clean editorial tabs, no card-per-paragraph clutter) */}
				<div className="mt-12 pt-8 border-t border-gray-200/80">
					<div className="flex flex-wrap gap-2 sm:gap-3 mb-5" role="tablist" aria-label="Institutional Background">
						{institutionalTabs.map((tab) => {
							const isActive = tab.id === activeTab;
							return (
								<button
									key={tab.id}
									type="button"
									role="tab"
									aria-selected={isActive}
									onClick={() => setActiveTab(tab.id)}
									className={`rsc-btn px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors ${
										isActive
											? "bg-gray-900 text-white border-gray-900"
											: "bg-white/70 text-gray-700 border-gray-200 hover:bg-white hover:text-gray-900"
									}`}
								>
									{tab.label}
								</button>
							);
						})}
					</div>

					<div role="tabpanel" className="max-w-4xl">
						<h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
							{selectedTab.label}
						</h3>
						<p className="text-sm sm:text-base text-gray-700 leading-relaxed text-justify sm:text-left m-0">
							{selectedTab.content}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
