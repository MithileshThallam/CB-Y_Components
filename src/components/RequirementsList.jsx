import { motion } from "framer-motion";

const requirements = [
    "Form validation with inline feedback",
    "Drag and drop component",
    "Modal popup workflow",
    "Expandable accordion sections",
    "Tooltip or hover-based information",
    "Live search filter (filter list while typing)",
    "Password strength meter (visual indicator)",
    "Multi-step form navigation (next/back)",
    "Confirm dialog before delete/update action",
    "Smooth scroll to section"
];

const RequirementsList = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#020617] to-[#0f172a] p-6 lg:p-12">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full max-w-2xl rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 shadow-[0_0_40px_rgba(34,211,238,0.2)]"
            >
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.1 }}
                    className="mb-8 text-center"
                >
                    <motion.h1
                        animate={{
                            textShadow: [
                                "0 0 12px rgba(34,211,238,0.5)",
                                "0 0 35px rgba(99,102,241,0.9)",
                                "0 0 12px rgba(34,211,238,0.5)"
                            ]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 font-extrabold tracking-wide text-2xl md:text-3xl lg:text-4xl mb-3"
                    >
                        Interactions and Events Requirements
                    </motion.h1>
                    <p className="text-gray-400 text-sm md:text-base">
                        You should implement any 5 from the below list:
                    </p>
                </motion.div>

                <div className="grid gap-3 md:gap-4 mt-6">
                    {requirements.map((req, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 * index }}
                            className="flex items-center group bg-[#020617]/50 rounded-xl p-4 border border-white/5 hover:border-cyan-400/50 hover:bg-white/5 transition-all duration-300"
                        >
                            <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/10 text-cyan-400 font-bold text-sm mr-4 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300 shadow-[0_0_10px_rgba(34,211,238,0.0)] group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                                {index + 1}
                            </div>
                            <span className="text-gray-300 group-hover:text-white transition-colors font-medium text-sm md:text-base">
                                {req}
                            </span>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="mt-10 text-center"
                >
                    <div className="inline-block px-6 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium shadow-[0_0_15px_rgba(99,102,241,0.15)]">
                        🌟 Choose your 5 favorites to implement
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default RequirementsList;
