import { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "../../config/testimonials";

const slideVariants: Variants = {
	hidden: (direction: number) => ({
		x: direction > 0 ? 50 : -50,
		opacity: 0,
	}),
	visible: {
		x: 0,
		opacity: 1,
		transition: {
			duration: 0.35,
			ease: "easeOut",
		},
	},
	exit: (direction: number) => ({
		x: direction > 0 ? -50 : 50,
		opacity: 0,
		transition: {
			duration: 0.25,
			ease: "easeInOut",
		},
	}),
};

const Testimonials = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [direction, setDirection] = useState(1);
	const [isAutoPlaying, setIsAutoPlaying] = useState(true);

	const nextSlide = () => {
		setDirection(1);
		setCurrentIndex((prev) => (prev + 1 >= testimonials.length ? 0 : prev + 1));
	};

	const prevSlide = () => {
		setDirection(-1);
		setCurrentIndex((prev) =>
			prev - 1 < 0 ? testimonials.length - 1 : prev - 1,
		);
	};

	useEffect(() => {
		if (!isAutoPlaying) return;
		const interval = setInterval(nextSlide, 5000);
		return () => clearInterval(interval);
	}, [isAutoPlaying, currentIndex]);

	const visibleTestimonials = [
		testimonials[currentIndex],
		testimonials[(currentIndex + 1) % testimonials.length],
		testimonials[(currentIndex + 2) % testimonials.length],
	];

	return (
		<section
			id="testimonials"
			className="py-12 px-6 bg-surface-alt/60 relative overflow-hidden transition-colors duration-300"
		>
			{/* Ambient Warm Brand Glows */}
			<div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
			<div className="absolute bottom-10 right-10 w-72 h-72 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

			<div className="container mx-auto relative z-10">
				{/* Heading */}
				<div className="text-center mb-16">
					<span className="text-xs font-bold tracking-widest text-badge-ink uppercase bg-badge px-3.5 py-1.5 rounded-full border border-badge-edge">
						Testimonials
					</span>
					<h2 className="text-4xl lg:text-5xl font-extrabold text-ink mt-4 mb-4 tracking-tight">
						What{" "}
						<span className="bg-gradient-to-r from-brand via-brand-hover to-accent bg-clip-text text-transparent">
							People Say
						</span>
					</h2>
					<p className="text-ink-muted max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
						Real experiences from patients and families who trusted Unity
						HomeCare Solutions with their loved ones.
					</p>
				</div>

				{/* Slider Container */}
				<div
					className="relative px-2 sm:px-12"
					onMouseEnter={() => setIsAutoPlaying(false)}
					onMouseLeave={() => setIsAutoPlaying(true)}
				>
					{/* Navigation Buttons */}
					<button
						onClick={prevSlide}
						aria-label="Previous testimonial"
						className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-card/90 border border-edge shadow-lg text-ink hover:bg-brand hover:text-on-brand hover:border-brand transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
					>
						<ChevronLeft className="h-5 w-5" />
					</button>

					<button
						onClick={nextSlide}
						aria-label="Next testimonial"
						className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-card/90 border border-edge shadow-lg text-ink hover:bg-brand hover:text-on-brand hover:border-brand transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
					>
						<ChevronRight className="h-5 w-5" />
					</button>

					{/* Cards Grid */}
					<div className="overflow-hidden py-4 px-2">
						<AnimatePresence mode="wait" custom={direction}>
							<motion.div
								key={currentIndex}
								custom={direction}
								variants={slideVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								className="grid grid-cols-1 lg:grid-cols-3 gap-8"
							>
								{visibleTestimonials.map((t, i) => {
									const initial = t.name ? t.name.charAt(0) : "U";

									return (
										<div
											key={`${t.name}-${i}`}
											className={`relative flex flex-col justify-between p-8 rounded-3xl border border-edge 
                                                bg-card/90 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:border-accent/50
                                                transition-all duration-300 group
                                                ${i > 0 ? "hidden lg:flex" : "flex"}`}
										>
											{/* Top Section: Quote Icon & Ratings */}
											<div>
												<div className="flex items-center justify-between mb-6">
													<div className="p-3 rounded-2xl bg-badge border border-badge-edge text-brand group-hover:bg-brand group-hover:text-on-brand transition-colors duration-300">
														<Quote className="h-6 w-6" />
													</div>
													<div className="flex items-center space-x-1">
														{[...Array(5)].map((_, starIndex) => (
															<Star
																key={starIndex}
																className="h-4 w-4 fill-accent text-accent"
															/>
														))}
													</div>
												</div>

												{/* Testimony Content */}
												<p className="text-ink-muted leading-relaxed text-base italic mb-8">
													"{t.message}"
												</p>
											</div>

											{/* Bottom Section: Author Details */}
											<div className="flex items-center space-x-4 pt-6 border-t border-edge">
												{t.avatar ? (
													<img
														src={t.avatar}
														alt={t.name}
														className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/30"
														loading="lazy"
													/>
												) : (
													<div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand to-accent text-on-brand font-bold text-lg flex items-center justify-center ring-2 ring-accent/30">
														{initial}
													</div>
												)}
												<div>
													<h3 className="font-bold text-base text-ink group-hover:text-brand transition-colors">
														{t.name}
													</h3>
													<p className="text-xs font-medium text-ink-muted">
														{t.role}
													</p>
												</div>
											</div>
										</div>
									);
								})}
							</motion.div>
						</AnimatePresence>
					</div>

					{/* Navigation Indicator Dots */}
					<div className="flex justify-center items-center mt-12 gap-2">
						{testimonials.map((_, index) => (
							<button
								key={index}
								onClick={() => {
									setDirection(index > currentIndex ? 1 : -1);
									setCurrentIndex(index);
								}}
								aria-label={`Go to slide ${index + 1}`}
								className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
									index === currentIndex
										? "w-8 bg-gradient-to-r from-brand to-accent"
										: "w-2.5 bg-edge hover:bg-ink-muted"
								}`}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Testimonials;
