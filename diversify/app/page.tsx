import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { GlassButton } from "@/components/ui/glass-button";
import FeaturesDemo from "@/components/features-demo";

export default function Home() {
	const words = [
		{ text: "Smart" },
		{ text: "Investing" },
		{ text: "with" },
		{ text: "Diversify", className: "text-blue-500 dark:text-blue-500" },
		{ text: "AI." },
	];

	return (
		<div className="w-full flex flex-col items-center">
			{/* Hero Section */}
			<section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 text-center">
				{/* Subtle Glow Backdrop */}
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-blue-500/10 blur-[120px] pointer-events-none" />
				
				<p className="text-neutral-800 dark:text-neutral-200 text-lg sm:text-2xl font-semibold mb-4 relative z-10">
					The future of personalized on-chain portfolios
				</p>
				<div className="relative z-10">
					<TypewriterEffectSmooth words={words} />
				</div>
				<div className="flex flex-col md:flex-row space-y-4 md:space-y-0 space-x-0 md:space-x-6 mt-10 relative z-10">
					<GlassButton size="lg" className="w-52 h-14 text-base">
						Start AI Risk Quiz
					</GlassButton>
					<button className="w-52 h-14 rounded-full bg-white text-black border border-neutral-200 text-base font-bold hover:bg-neutral-100 transition-all shadow-xl">
						Explore Portfolios
					</button>
				</div>
			</section>

			{/* Features Section */}
			<FeaturesDemo />
		</div>
	);
}
