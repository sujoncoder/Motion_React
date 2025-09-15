import { motion } from "motion/react"


const LoaderCircle = () => {
    return (
        <div className="flex space-x-2 mt-20">
            {[...Array(3)].map((_, index) => (
                <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 0.8, ease: "easeInOut", repeat: Infinity, repeatDelay: index * 0.5 }}
                    key={index}
                    className="w-8 h-8 bg-pink-400 rounded-full shadow"
                >

                </motion.div>
            ))

            }
        </div >
    )
}

export default LoaderCircle