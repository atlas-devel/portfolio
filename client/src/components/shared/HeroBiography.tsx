import { motion } from "framer-motion";
import useExpandableText from "../../hooks/useExpandableText";

const biography =
  "I am a full-stack software engineer and technical lead with experience building web applications across frontend and backend. I work with React, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and Prisma, and I currently serve as Co-Founder and CTO at 9Coll.";

const HeroBiography = () => {
  const { expanded, toggle } = useExpandableText(biography);
  return (
    <div className="max-w-[700px]">
      <motion.p
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className={`mt-1 md:mt-3 text-sm leading-relaxed text-gray-400/90 sm:text-base ${expanded ? "line-clamp-none" : "line-clamp-3 lg:line-clamp-none"}`}
      >
        I am a full-stack software engineer and technical lead with experience
        building web applications across frontend and backend. I work with React,
        Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and Prisma, and I
        currently serve as Co-Founder and CTO at{" "}
        <span className="font-medium text-[#02a94c]">9Coll</span>.
      </motion.p>
      <button
        type="button"
        onClick={toggle}
        className="mt-2 inline-block cursor-pointer text-sm font-medium text-[#02a94c] transition-colors duration-300 hover:text-[#02a94c] lg:hidden"
      >
        {expanded ? "Show Less ←" : "Read More →"}
      </button>
    </div>
  );
};

export default HeroBiography;
