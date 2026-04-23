'use client';
import { Zap, Cpu, ShieldCheck, BarChart3, Rocket, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from '@/components/ui/grid-feature-cards';

const features = [
	{
		title: 'AI Risk Profiling',
		icon: Sparkles,
		description: 'Advanced AI algorithms to determine your exact risk tolerance and investment goals.',
	},
	{
		title: 'On-Chain Portfolios',
		icon: BarChart3,
		description: 'Fully decentralized portfolios built directly on-chain for maximum transparency.',
	},
	{
		title: 'Initia Infrastructure',
		icon: Rocket,
		description: 'Leveraging Initia for lightning-fast transactions and extremely low gas fees.',
	},
	{
		title: 'Smart Rebalancing',
		icon: Cpu,
		description: 'Automatic portfolio adjustments based on market conditions and your risk profile.',
	},
	{
		title: 'Secure & Private',
		icon: ShieldCheck,
		description: 'Your assets remain under your control at all times with industry-leading security.',
	},
	{
		title: 'Fast Execution',
		icon: Zap,
		description: 'Execute complex multi-asset trades in seconds with our optimized routing.',
	},
];

export default function FeaturesDemo() {
	return (
		<section className="py-16 md:py-32 w-full">
			<div className="mx-auto w-full max-w-5xl space-y-12 px-4">
				<AnimatedContainer className="mx-auto max-w-3xl text-center">
					<h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
						Smarter DeFi, Powered by AI
					</h2>
					<p className="text-muted-foreground mt-4 text-base tracking-wide text-balance md:text-lg">
						Diversify AI simplifies complex on-chain investing by creating tailored portfolios that match your financial dna.
					</p>
				</AnimatedContainer>

				<AnimatedContainer
					delay={0.4}
					className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
				>
					{features.map((feature, i) => (
						<FeatureCard key={i} feature={feature} />
					))}
				</AnimatedContainer>
			</div>
		</section>
	);
}

type ViewAnimationProps = {
	delay?: number;
	className?: string;
	children: React.ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
	const shouldReduceMotion = useReducedMotion();

	if (shouldReduceMotion) {
		return <div className={className}>{children}</div>;
	}

	return (
		<motion.div
			initial={{ filter: 'blur(4px)', translateY: 20, opacity: 0 }}
			whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
			viewport={{ once: true }}
			transition={{ delay, duration: 0.8 }}
			className={className}
		>
			{children}
		</motion.div>
	);
}
