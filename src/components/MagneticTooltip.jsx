import { motion } from 'framer-motion';

export default function MagneticTooltip({ text, visible, x, y }) {
    return (
        <motion.div
            className={`magnetic-tooltip ${visible ? 'visible' : ''}`}
            animate={{
                x: x + 16,
                y: y + 16,
            }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
                mass: 0.5,
            }}
        >
            {text}
        </motion.div>
    );
}
