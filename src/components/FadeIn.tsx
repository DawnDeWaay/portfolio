import { motion } from "motion/react";

const FadeIn = ({ bgColor }: { bgColor: string }) => {
	return (
		<motion.div
			className="pointer-events-none fixed top-0 left-0 h-[30vh] w-full z-30"
			initial={false}
			animate={{
				background: `linear-gradient(to bottom, ${bgColor} 0%, ${bgColor} 40%, transparent 100%)`,
			}}
		/>
	);
};

export default FadeIn;
