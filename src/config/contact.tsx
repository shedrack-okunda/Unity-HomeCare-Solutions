import { Mail, MapPin, Phone } from "lucide-react";

export const CONTACT_CARDS = [
	{
		icon: Phone,
		title: "Call Us",
		description: "Speak directly to a caregiver or nurse anytime, day or night",
		content: (
			<div>
				<a
					href="tel:+254703919412"
					className="text-brand hover:text-accent font-semibold hover:underline transition-colors"
				>
					+254 703 919 412
				</a>
				<span className="text-ink-muted">{" / "}</span>
				<a
					href="tel:+254724551516"
					className="text-brand hover:text-accent font-semibold hover:underline transition-colors"
				>
					+254 724 551 516
				</a>
			</div>
		),
		gradient: "from-brand to-accent",
	},
	{
		icon: Mail,
		title: "Email Us",
		description:
			"Send us your questions and care needs — we respond promptly with guidance",
		content: (
			<a
				href="mailto:unitycarehomes2017@gmail.com"
				className="text-brand hover:text-accent font-semibold hover:underline transition-colors"
			>
				unitycarehomes2017@gmail.com
			</a>
		),
		gradient: "from-brand-hover to-accent",
	},
	{
		icon: MapPin,
		title: "Visit Us",
		description:
			"Visit us or schedule a consultation with our care coordinators",
		content: <p className="text-brand font-semibold">Nairobi, Kenya</p>,
		gradient: "from-brand to-brand-hover",
	},
];
