import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';

const Navbar = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
		setIsMenuOpen(false);

		const handleScroll = () => {
			setIsScrolled(window.scrollY > window.innerHeight);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [pathname]);

	const navLinkClass = (active) =>
		`text-sm transition-colors duration-150 font-semibold ${
			active ? "text-blue-700" : "text-gray-800 hover:text-blue-600"
		}`;

	const mobileLinkClass = (active) =>
		`text-base font-semibold transition-colors duration-150 ${
			active ? "text-blue-700" : "text-gray-800 hover:text-blue-600"
		}`;

	return (
		<nav className={`z-50 fixed w-full backdrop-blur-md shadow-sm h-[4.2rem] flex items-center justify-center transition-colors duration-200 ${isScrolled ? "bg-white/85 text-black border-b border-gray-200/60" : "bg-white/95 text-black"}`}>
			<div className="flex-1 flex items-center justify-between w-full mx-auto px-4 sm:px-8 lg:px-6">
				{/* Left Section - WCE Logo */}
				<Link to="/" className="flex-shrink-0 flex items-center gap-2.5">
					<img className="h-10 sm:h-12 w-auto object-contain" src='/wcelogo.png' alt="Walchand College of Engineering Logo" />
					<div className="hidden sm:flex flex-col leading-tight">
						<span className="font-extrabold text-sm tracking-wide text-gray-900">RSC 2027</span>
						<span className="text-[11px] text-gray-500 font-medium">Walchand College of Engineering</span>
					</div>
				</Link>

				{/* Middle Section - Desktop Navigation Links */}
				<div className="hidden lg:flex gap-6 flex-grow justify-center items-center">
					<Link
						to="/"
						onClick={() => window.scrollTo(0, 0)}
						className={navLinkClass(pathname === "/")}
					>
						Home
					</Link>
					<HashLink
						smooth
						to="/#about"
						className={navLinkClass(false)}
					>
						About
					</HashLink>
					<HashLink
						smooth
						to="/#programme"
						className={navLinkClass(false)}
					>
						Programme
					</HashLink>
					<HashLink
						smooth
						to="/#organizers"
						className={navLinkClass(false)}
					>
						Committee
					</HashLink>
					<Link
						to="/posterpresentation"
						className={navLinkClass(pathname === "/posterpresentation")}
					>
						Poster (PG)
					</Link>
					<Link
						to="/ips"
						className={navLinkClass(pathname === "/ips")}
					>
						IPS (UG)
					</Link>
					<Link
						to="/phd-workshop"
						className={navLinkClass(pathname === "/phd-workshop" || pathname === "/workshop" || pathname === "/researchpresentation")}
					>
						Ph.D. Workshop
					</Link>
					<Link
						to="/contact"
						className={navLinkClass(pathname === "/contact")}
					>
						Contact
					</Link>
				</div>

				{/* Right Section - ACM Logo & Mobile Hamburger */}
				<div className="flex items-center space-x-4">
					<img className="h-9 sm:h-11 w-auto object-contain" src='/acmlogo.png' alt="WCE ACM Student Chapter Logo" />

					{/* Mobile Menu Button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="lg:hidden p-2 text-gray-800 hover:text-blue-600 focus-visible:outline-blue-600 rounded-md transition-colors duration-150"
						aria-label="Toggle menu"
						aria-expanded={isMenuOpen}
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							className="h-6 w-6"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
							/>
						</svg>
					</button>
				</div>

				{/* Mobile Menu Dropdown */}
				<div className={`lg:hidden absolute z-50 top-16 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl flex flex-col p-6 space-y-3.5 border border-gray-200 transition-all duration-200 ${isMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'}`}>
					<Link
						to="/"
						onClick={() => {
							setIsMenuOpen(false);
							window.scrollTo(0, 0);
						}}
						className={mobileLinkClass(pathname === "/")}
					>
						Home
					</Link>
					<HashLink
						smooth
						to="/#about"
						onClick={() => setIsMenuOpen(false)}
						className={mobileLinkClass(false)}
					>
						About
					</HashLink>
					<HashLink
						smooth
						to="/#programme"
						onClick={() => setIsMenuOpen(false)}
						className={mobileLinkClass(false)}
					>
						Programme Overview
					</HashLink>
					<HashLink
						smooth
						to="/#organizers"
						onClick={() => setIsMenuOpen(false)}
						className={mobileLinkClass(false)}
					>
						Committee
					</HashLink>
					<Link
						to="/posterpresentation"
						onClick={() => {
							setIsMenuOpen(false);
							window.scrollTo(0, 0);
						}}
						className={mobileLinkClass(pathname === "/posterpresentation")}
					>
						Poster Presentation (PG)
					</Link>
					<Link
						to="/ips"
						onClick={() => {
							setIsMenuOpen(false);
							window.scrollTo(0, 0);
						}}
						className={mobileLinkClass(pathname === "/ips")}
					>
						Innovative Project Showcasing (UG)
					</Link>
					<Link
						to="/phd-workshop"
						onClick={() => {
							setIsMenuOpen(false);
							window.scrollTo(0, 0);
						}}
						className={mobileLinkClass(pathname === "/phd-workshop")}
					>
						Ph.D. Workshop
					</Link>
					<Link
						to="/contact"
						onClick={() => {
							setIsMenuOpen(false);
							window.scrollTo(0, 0);
						}}
						className={mobileLinkClass(pathname === "/contact")}
					>
						Contact Us
					</Link>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
