import { Link, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { NavLinks } from "../../config/navigation";
import { useTheme } from "../../context/ThemeContext";

const ThemeSwitcher = () => {
	const { theme, toggleTheme } = useTheme();
	const isDark = theme === "dark";

	return (
		<button
			type="button"
			onClick={toggleTheme}
			aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
			title={isDark ? "Switch to light mode" : "Switch to dark mode"}
			className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-edge bg-surface-alt text-ink hover:border-brand hover:text-brand transition-colors cursor-pointer text-sm font-semibold"
		>
			{isDark ? (
				<>
					<Sun className="w-4 h-4 text-accent" />
					<span className="hidden lg:inline">Light</span>
				</>
			) : (
				<>
					<Moon className="w-4 h-4 text-brand" />
					<span className="hidden lg:inline">Dark</span>
				</>
			)}
		</button>
	);
};

const Navbar = () => {
	const location = useLocation();

	return (
		<>
			{/* Top Bar: Brand logo, Desktop Navigation & Theme Switcher */}
			<nav className="fixed top-0 left-0 w-full z-50 transition-colors duration-300 bg-surface/95 border-b border-edge backdrop-blur-lg">
				<div className="container mx-auto px-6 py-4 flex items-center justify-between">
					{/* Logo */}
					<Link to="/" className="flex items-center space-x-3">
						<img
							src="/images/unitylogo.jpeg"
							alt="Unity Logo"
							className="w-12 h-12 rounded-full border border-edge object-cover"
						/>
						<span className="text-base font-bold bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
							Unity HomeCare
						</span>
					</Link>

					{/* Desktop Menu with Icons + Switcher */}
					<div className="hidden md:flex items-center space-x-4">
						<div className="flex items-center space-x-2">
							{NavLinks.map(({ path, name, icon: Icon }) => {
								const isActive = location.pathname === path;
								return (
									<Link
										key={path}
										to={path}
										className={`flex items-center space-x-2 font-bold transition-colors py-1.5 px-3 rounded-lg ${
											isActive
												? "text-badge-ink bg-badge"
												: "text-ink-muted hover:text-ink hover:bg-surface-alt"
										}`}
									>
										<Icon className="w-4 h-4" />
										<span>{name}</span>
									</Link>
								);
							})}
						</div>

						<ThemeSwitcher />
					</div>

					{/* Mobile Top-Right Theme Switcher */}
					<div className="md:hidden">
						<ThemeSwitcher />
					</div>
				</div>
			</nav>

			{/* Mobile Bottom Navigation Bar */}
			<nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 transition-colors duration-300 bg-surface/95 border-t border-edge backdrop-blur-lg px-2 py-2">
				<div className="flex justify-around items-center">
					{NavLinks.map(({ path, name, icon: Icon }) => {
						const isActive = location.pathname === path;
						return (
							<Link
								key={path}
								to={path}
								className={`flex flex-col items-center justify-center space-y-1 py-1 px-2 rounded-lg text-xs font-semibold transition-colors ${
									isActive ? "text-brand" : "text-ink-muted hover:text-ink"
								}`}
							>
								<Icon className="w-5 h-5" />
								<span className="text-[10px]">{name}</span>
							</Link>
						);
					})}
				</div>
			</nav>
		</>
	);
};

export default Navbar;
