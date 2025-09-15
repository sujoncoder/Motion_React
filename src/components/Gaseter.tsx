import { motion } from "motion/react";


const Gaseter = () => {
    return (
        <motion.div
            drag
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileDrag={{ scale: 1, background: "orange" }}
            dragConstraints={{
                top: -50,
                bottom: -50,
                left: -50,
                right: -50
            }}
            dragElastic={0.2}
            transition={{ type: "spring", stiffness: 100, duration: 1 }}
            className="bg-yellow-400 rounded h-32 w-32 mt-20 shadow"
        >

        </motion.div>
    )
}

export default Gaseter