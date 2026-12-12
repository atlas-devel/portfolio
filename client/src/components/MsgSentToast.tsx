import { motion } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { useGlobalContext } from "../context/GlobalContext";

const MsgSentToast = () => {
  const { showToast, setShowToast, toastInfo } = useGlobalContext();
  const { message, detail, color, Icon } = toastInfo;

  if (!showToast) return null;

  const accent = color || "#02a94c";

  return (
    <div className="pointer-events-none fixed inset-x-4 top-20 z-[70] flex justify-center sm:inset-x-auto sm:right-6 sm:top-24 sm:justify-end">
      <motion.div
        initial={{ opacity: 0, y: -18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        aria-live="polite"
        className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-[#143d31] bg-[#06191a]/95 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        <div
          className="h-1 w-full"
          style={{
            backgroundImage: `linear-gradient(90deg, ${accent}, #0891b2)`,
          }}
        />
        <div className="flex items-start gap-3 px-4 py-4 pr-11 sm:px-5">
          <span
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-lg"
            style={{
              color: accent,
              backgroundColor: `${accent}1a`,
              borderColor: `${accent}33`,
            }}
          >
            {Icon}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">{message}</p>
            <p className="mt-1 text-xs leading-5 text-gray-400">{detail}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowToast(false)}
          aria-label="Dismiss notification"
          className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-gray-500 transition hover:bg-white/5 hover:text-white"
        >
          <IoClose className="h-4 w-4" />
        </button>
        <motion.span
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 5, ease: "linear" }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left"
          style={{ backgroundColor: accent }}
        />
      </motion.div>
    </div>
  );
};

export default MsgSentToast;
