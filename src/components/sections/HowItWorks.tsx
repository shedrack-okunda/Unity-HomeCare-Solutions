import { motion, type Variants } from "framer-motion";
import { steps } from "../../config/howitworks";

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 25 },
	visible: (i: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: i * 0.1,
			duration: 0.5,
			ease: "easeOut",
		},
	}),
};

const HowItWorks = () => {
	return (
		<section className="py-12 px-6 bg-surface-alt border-t border-edge transition-colors duration-300">
			<div className="container mx-auto text-center">
				<h2 className="text-4xl font-bold text-ink mb-4">
					How It{" "}
					<span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
						Works
					</span>
				</h2>

				<p className="text-ink-muted max-w-2xl mx-auto mb-12">
					Simple steps to get compassionate home care for your loved ones
					without stress.
				</p>

				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{steps.map((step, i) => {
						const StepIcon = step.icon;
						return (
							<motion.div
								key={step.title}
								custom={i}
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true, amount: 0.2 }}
								variants={cardVariants}
								whileHover={{
									y: -6,
									transition: { duration: 0.2, ease: "easeOut" },
								}}
								className="group p-6 rounded-2xl bg-card border border-edge shadow-sm hover:shadow-xl hover:border-accent transition-all duration-300"
							>
								<div className="flex justify-center mb-4">
									<div className="p-3.5 rounded-full bg-badge border border-badge-edge text-brand group-hover:scale-110 transition-transform duration-300">
										<StepIcon className="h-6 w-6" />
									</div>
								</div>

								<h3 className="text-lg font-semibold text-ink mb-2 group-hover:text-brand transition-colors">
									{step.title}
								</h3>

								<p className="text-sm text-ink-muted leading-relaxed">
									{step.description}
								</p>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default HowItWorks;
