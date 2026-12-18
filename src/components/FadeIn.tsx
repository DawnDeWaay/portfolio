const FadeIn = () => {
	return (
		<div
			className="pointer-events-none fixed top-0 left-0 h-[30vh] w-full z-30"
			style={{
				background:
					"linear-gradient(to bottom, #AAC7D7 0%, #AAC7D7 40%, transparent 100%)",
			}}
		/>
	);
};

export default FadeIn;
