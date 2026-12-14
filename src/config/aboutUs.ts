import { Clock, Heart, Shield, Star, Users } from "lucide-react";

export const LEFT_CARDS = [
	{
		icon: Users,
		title: "Certified Caregivers & Nurses",
		desc: "Certified healthcare providers with years of experience",
		classes: "bg-card border-edge",
		iconColor: "text-brand",
	},
	{
		icon: Clock,
		title: "Always Available Support",
		desc: "Care and assistance whenever your family needs it — day or night",
		classes: "bg-card border-edge",
		iconColor: "text-accent",
	},
];

export const RIGHT_CARDS = [
	{
		icon: Shield,
		title: "Safety First",
		classes:
			"bg-gradient-to-br from-surface-alt to-badge border-badge-edge sm:mt-8",
		iconColor: "text-brand",
	},
	{
		icon: Star,
		title: "Quality Assured",
		classes:
			"bg-gradient-to-br from-badge to-surface-alt border-badge-edge sm:mt-4",
		iconColor: "text-accent",
	},
	{
		icon: Heart,
		title: "Compassionate Care",
		classes: "bg-gradient-to-br from-badge to-surface-alt border-badge-edge",
		iconColor: "text-brand",
	},
	{
		icon: Users,
		title: "Family Focused",
		classes:
			"bg-gradient-to-br from-surface-alt to-badge border-badge-edge sm:-mt-4",
		iconColor: "text-accent",
	},
];
