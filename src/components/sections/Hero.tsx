import { ArrowRight, Shield } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useNavigate } from "react-router-dom";
import type React from "react";

const titleVariants: Variants = {
	hidden: { opacity: 0, y: 60 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.8, type: "spring", stiffness: 70 },
	},
};

const paragraphVariants: Variants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.9, ease: "easeOut", delay: 0.2 },
	},
};

const buttonVariants: Variants = {
	hidden: { opacity: 0, scale: 0.8 },
	visible: (i: number) => ({
		opacity: 1,
		scale: 1,
		transition: {
			duration: 0.5,
			delay: 0.4 + i * 0.15,
			ease: "easeOut",
		},
	}),
};

const statsVariants: Variants = {
	hidden: { opacity: 0, y: 20 },
	visible: (i: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.5,
			delay: 0.8 + i * 0.2,
			ease: "easeOut",
		},
	}),
};

const imageVariants: Variants = {
	hidden: { opacity: 0, scale: 0.9, y: 50 },
	visible: {
		opacity: 1,
		scale: 1,
		y: 0,
		transition: { duration: 1, delay: 0.6, ease: "easeOut" },
	},
};

const Hero: React.FC = () => {
	const navigate = useNavigate();

	return (
		<section
			id="home"
			aria-labelledby="hero-heading"
			className="pt-4 pb-16 px-6 bg-gradient-to-br from-surface via-surface-alt to-badge/40"
		>
			<div className="container mx-auto">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					{/* Left content */}
					<div className="space-y-8">
						<div className="space-y-6">
							<motion.div
								initial="hidden"
								whileInView="visible"
								variants={paragraphVariants}
								className="inline-flex items-center px-4 py-2 mt-4 rounded-full bg-badge text-badge-ink border border-badge-edge"
							>
								<Shield className="h-4 w-4 mr-2 text-accent" />
								<span className="text-sm font-medium">
									Compassionate Home Healthcare
								</span>
							</motion.div>

							<motion.h1
								id="hero-heading"
								initial="hidden"
								animate="visible"
								viewport={{ once: true, amount: 0.2 }}
								variants={titleVariants}
								className="text-3xl lg:text-5xl font-bold leading-tight text-ink"
							>
								Providing Trusted Care for Your{" "}
								<span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
									Loved Ones
								</span>
								<br /> at Home
							</motion.h1>

							<motion.p
								initial="hidden"
								animate="visible"
								viewport={{ once: true, amount: 0.2 }}
								variants={paragraphVariants}
								className="text-xl leading-relaxed text-ink-muted"
							>
								We provide compassionate home nursing and personalized
								healthcare support to help your loved ones recover, heal, and
								live comfortably in the place they feel safest — home.
							</motion.p>
						</div>

						{/* Buttons */}
						<div className="flex flex-col sm:flex-row gap-4">
							{[
								{
									label: "Explore Our Services",
									onClick: () => navigate("/services"),
									primary: true,
								},
								{
									label: "Get In Touch",
									onClick: () => navigate("/contact"),
									primary: false,
								},
							].map((btn, i) => (
								<motion.button
									key={i}
									custom={i}
									initial="hidden"
									animate="visible"
									viewport={{ once: true, amount: 0.2 }}
									variants={buttonVariants}
									onClick={btn.onClick}
									className={`inline-flex items-center justify-center gap-2 
px-6 py-3 rounded-xl font-semibold text-base transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface
${
	btn.primary
		? `group bg-gradient-to-r from-brand via-brand-hover to-accent text-on-brand 
        shadow-lg hover:shadow-accent/30 
        border border-transparent 
        hover:-translate-y-0.5`
		: "border-2 border-edge text-ink hover:bg-surface-alt"
}`}
								>
									{btn.label}

									{btn.primary && (
										<ArrowRight
											className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
											aria-hidden="true"
										/>
									)}
								</motion.button>
							))}
						</div>

						{/* Stats */}
						<div className="flex ml-5 items-center space-x-8">
							{[
								{ label: "Available", value: "24/7" },
								{ label: "Families Served", value: "200+" },
								{ label: "Rated Service", value: "5★" },
							].map((stat, i) => (
								<motion.div
									key={i}
									custom={i}
									initial="hidden"
									animate="visible"
									viewport={{ once: true, amount: 0.2 }}
									variants={statsVariants}
									className="text-center"
								>
									<div className="text-3xl font-bold text-ink">
										{stat.value}
									</div>

									<div className="text-sm text-ink-muted">{stat.label}</div>
								</motion.div>
							))}
						</div>
					</div>

					{/* Right image */}
					<motion.div
						initial="hidden"
						animate="visible"
						viewport={{ once: true, amount: 0.2 }}
						variants={imageVariants}
						className="relative"
					>
						<img
							src="/images/hero.png"
							alt="Professional nurse providing compassionate care to elderly patient"
							className="w-full h-auto rounded-2xl shadow-2xl border border-edge object-cover"
							loading="eager"
							width={600}
							height={500}
						/>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
