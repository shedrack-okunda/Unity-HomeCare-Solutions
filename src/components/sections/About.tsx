import { motion, type Variants } from "framer-motion";
import HowItWorks from "./HowItWorks";
import { LEFT_CARDS, RIGHT_CARDS } from "../../config/aboutUs";

const textVariants: Variants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: "easeOut" },
	},
};

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 30 },
	visible: (i: number) => ({
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: "easeOut", delay: i * 0.1 },
	}),
};

const AboutUs = () => {
	return (
		<>
			<section
				id="about"
				aria-labelledby="about-title"
				className="py-12 px-6 bg-surface transition-colors duration-300"
			>
				<div className="container mx-auto">
					<div className="grid lg:grid-cols-2 gap-16 items-center">
						{/* Left Content */}
						<div className="space-y-8">
							<motion.div
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true, amount: 0.2 }}
								variants={textVariants}
								className="space-y-6"
							>
								<h2
									id="about-title"
									className="text-4xl lg:text-5xl font-bold text-ink text-center lg:text-left"
								>
									Why Families Trust{" "}
									<span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
										Unity HomeCare Solutions?
									</span>
								</h2>

								<p className="text-xl text-center lg:text-left leading-relaxed text-ink-muted">
									We bring professional and compassionate healthcare directly
									into the home, so families can feel confident their loved ones
									are safe, cared for, and treated with dignity. We don’t just
									provide care — we support families through every step of the
									healing journey.
								</p>
							</motion.div>

							{/* Two left cards */}
							<div className="grid sm:grid-cols-2 gap-6">
								{LEFT_CARDS.map((card, i) => {
									const IconComponent = card.icon;
									return (
										<motion.div
											key={card.title}
											initial="hidden"
											whileInView="visible"
											viewport={{ once: true, amount: 0.2 }}
											custom={i}
											variants={cardVariants}
											className="p-6 rounded-xl bg-card border border-edge shadow-sm hover:border-accent/60 transition-colors"
										>
											<div className="w-12 h-12 rounded-lg bg-badge border border-badge-edge flex items-center justify-center mb-4">
												<IconComponent
													aria-hidden="true"
													className="h-6 w-6 text-brand"
												/>
											</div>
											<h3 className="font-semibold mb-2 text-ink">
												{card.title}
											</h3>
											<p className="text-sm text-ink-muted leading-relaxed">
												{card.desc}
											</p>
										</motion.div>
									);
								})}
							</div>
						</div>

						{/* Right Grid of Feature Cards */}
						<div className="relative">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
								{RIGHT_CARDS.map((card, i) => {
									const IconComponent = card.icon;
									return (
										<motion.div
											key={card.title}
											initial="hidden"
											whileInView="visible"
											viewport={{ once: true, amount: 0.2 }}
											custom={i}
											variants={cardVariants}
											className="p-6 rounded-2xl bg-surface-alt border border-edge shadow-sm hover:border-accent/60 transition-colors"
										>
											<div className="w-12 h-12 rounded-xl bg-badge border border-badge-edge flex items-center justify-center mb-4">
												<IconComponent
													aria-hidden="true"
													className="h-6 w-6 text-accent"
												/>
											</div>
											<h4 className="font-semibold text-ink">{card.title}</h4>
										</motion.div>
									);
								})}
							</div>
						</div>
					</div>
				</div>
			</section>

			<HowItWorks />
		</>
	);
};

export default AboutUs;
