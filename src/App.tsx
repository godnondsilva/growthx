import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

/**
 * Main App Component
 * Features a synchronized upward shift and a final fade-out.
 */
export default function App() {
	// Diagonal Wipe for the "Base" solid fill
	const diagonalFillAnimation: Variants = {
		initial: { clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%)' },
		animate: {
			clipPath: 'polygon(0% 100%, 250% 100%, 0% -150%)',
			transition: { duration: 1.8, ease: [0.65, 0, 0.35, 1], delay: 0.3 },
		},
	};

	// Vertical Wipe for the "Base" outline (Bottom to Top)
	const verticalOutlineAnimation: Variants = {
		initial: { clipPath: 'inset(100% 0% 0% 0%)' },
		animate: {
			clipPath: 'inset(0% 0% 0% 0%)',
			transition: { duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.1 },
		},
	};

	// Text reveal
	const textRevealVariants: Variants = {
		initial: { opacity: 0, y: 10 },
		animate: {
			opacity: 1,
			y: 0,
			transition: {
				delay: 1.2,
				duration: 0.8,
				ease: 'easeOut',
			},
		},
	};

	// Synchronized Master Shift + Final Fade Out
	// The 'as any' or explicit Transition typing solves the "property-specific transition" error
	const masterShiftVariants: Variants = {
		initial: {
			y: 40,
			opacity: 1,
		},
		animate: {
			y: 0,
			opacity: [1, 1, 0],
			transition: {
				y: {
					delay: 1.2,
					duration: 1.2,
					ease: [0.65, 0, 0.35, 1],
				},
				opacity: {
					times: [0, 0.8, 1],
					delay: 0,
					duration: 4.5,
					ease: 'easeInOut',
				},
			},
		},
	};

	return (
		<div className='min-h-screen bg-zinc-950 flex items-center justify-center p-4 overflow-hidden'>
			<div className='relative w-full max-w-2xl aspect-square flex flex-col items-center justify-center'>
				<AnimatePresence mode='wait'>
					<motion.div
						variants={masterShiftVariants}
						initial='initial'
						animate='animate'
						className='relative w-full flex flex-col items-center'
					>
						{/* Logo Group */}
						<div className='relative w-64 h-64 flex items-center justify-center'>
							{/* Star Layer */}
							<div className='absolute inset-0 flex items-center justify-center'>
								<StarLayer className='text-white fill-white' />
							</div>

							{/* Base Layer */}
							<div className='absolute inset-0 flex items-center justify-center'>
								<BaseLayer
									className='text-white'
									fillTransition={diagonalFillAnimation}
									outlineTransition={verticalOutlineAnimation}
								/>
							</div>
						</div>

						{/* ELEVATE Text */}
						<motion.div
							variants={textRevealVariants}
							className='w-full max-w-md mt-16'
						>
							<ElevateText className='text-white' />
						</motion.div>
					</motion.div>
				</AnimatePresence>
			</div>
		</div>
	);
}

// --- Sub-components remain the same but use the props passed down ---

function ElevateText({ className }: { className?: string }) {
	return (
		<svg
			viewBox='0 0 1665 161'
			fill='none'
			className={`w-full h-auto ${className}`}
		>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M1087.8 3.89427H1080.81L1006.13 156.569H1031.8L1053.95 110.657H1122.48L1144.44 156.569H1170.19L1097.29 3.89427H1090.63L1089.29 0.471405L1087.8 3.89427ZM1111.89 87.9335C1101.56 66.1383 1093.86 49.6536 1088.78 38.579C1083.45 49.8241 1075.51 66.2983 1064.93 87.9335H1111.89ZM0.350586 3.89427H103.919V26.6173H23.2733V65.9755H98.9286V88.6986H23.2733V133.846H107.712V156.569H0.350586V3.89427ZM257.966 3.89427H280.888V133.846H363.53V156.569H257.966V3.89427ZM505.834 3.89427H609.402V26.6173H528.756V65.9755H604.412V88.6986H528.756V133.846H613.195V156.569H505.834V3.89427ZM736.051 3.89427H761.738L763.792 8.21202C789.132 61.4862 806.696 98.9801 816.53 120.611C818.662 115.97 821.281 110.272 824.389 103.517C834.172 82.2554 848.794 50.514 868.257 8.29438L870.286 3.89427H896.221L824.648 156.569H818.572L817.328 160.298L815.73 156.569H807.846L736.051 3.89427ZM1280.84 3.89427H1414.35V26.6173H1358.26V156.569H1335.33V26.6173H1280.84V3.89427ZM1557.35 3.89427H1660.92V26.6173H1580.27V65.9755H1655.93V88.6986H1580.27V133.846H1664.71V156.569H1557.35V3.89427Z'
				fill='currentColor'
			/>
		</svg>
	);
}

function StarLayer({ className }: { className?: string }) {
	return (
		<svg
			width='276'
			height='300'
			viewBox='0 0 276 300'
			fill='none'
			className={`w-full h-full overflow-visible ${className}`}
		>
			<motion.g
				initial={{ x: -120, y: -20, rotate: -360, scale: 0.125, opacity: 0 }}
				animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
				transition={{ duration: 1.4, ease: 'linear', delay: 0.1 }}
				style={{ transformOrigin: '138px 75px' }}
			>
				<path
					d='M138.177 0L138.183 0.950195C138.685 40.8119 170.722 73.0245 210.351 73.5293L211.296 73.5361V74.7969C171.233 74.7969 138.689 107.205 138.183 147.383L138.177 148.333H136.916C136.916 107.717 104.176 74.7969 63.7964 74.7969V73.5361L64.7417 73.5293C104.685 73.0203 136.916 40.2986 136.916 0H138.177Z'
					fill='currentColor'
				/>
			</motion.g>
		</svg>
	);
}

function BaseLayer({
	className,
	fillTransition,
	outlineTransition,
}: {
	className?: string;
	fillTransition: Variants;
	outlineTransition: Variants;
}) {
	const pathData =
		'M137.333 300L137.321 298.231C136.375 223.456 75.4641 163.131 0.464001 163.131L0.464001 161.87L275.463 161.87L275.463 163.131C199.872 163.131 138.594 224.409 138.594 300L137.333 300Z';

	return (
		<svg
			width='276'
			height='300'
			viewBox='0 0 276 300'
			fill='none'
			className={`w-full h-full ${className}`}
		>
			<defs>
				<linearGradient id='outlineGradient' x1='0%' y1='100%' x2='0%' y2='0%'>
					<stop offset='0%' stopColor='rgba(255, 255, 255, 1)' />
					<stop offset='20%' stopColor='rgba(255, 255, 255, 0.9)' />
					<stop offset='60%' stopColor='rgba(255, 255, 255, 0.4)' />
					<stop offset='100%' stopColor='rgba(255, 255, 255, 0.05)' />
				</linearGradient>
			</defs>

			<motion.path
				d={pathData}
				stroke='url(#outlineGradient)'
				strokeWidth='2'
				strokeLinecap='round'
				variants={outlineTransition}
				initial='initial'
				animate='animate'
			/>

			<motion.path
				d={pathData}
				fill='currentColor'
				variants={fillTransition}
				initial='initial'
				animate='animate'
			/>
		</svg>
	);
}
