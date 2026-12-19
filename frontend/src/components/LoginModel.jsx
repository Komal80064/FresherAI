import { FiPlay, FiX } from "react-icons/fi";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import api from "../utils/axios";

const LoginModel = ({ onClose, setUser }) => {
  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();

      const response = await api.post("/api/auth/login", { token });
      setUser(response?.data.user);

      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDemoAuth = async () => {
    try {
      const response = await api.post("/api/auth/demo");
      setUser(response?.data.user);
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md px-4">
      <div className="relative w-full max-w-sm bg-[#0A0A0A]/80 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
        <div className="absolute inset-0 bg-linear-to-br from-white/8 via-transparent to-transparent pointer-events-none" />
        <div className="relative p-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
          >
            <FiX size={16} />{" "}
          </button>
          <h2 className="text-lg font-bold text-center mb-2 text-white">
            Sign In to{" "}
            <span className="font-semibold text-lg tracking-tight text-white">
              FresherAI
            </span>
          </h2>
          <p className="text-white/45 text-center text-xs">
            Continue your AI interview journey
          </p>

          <div className="mt-7">
            <motion.button
              onClick={handleGoogleAuth}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/15 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.14] shadow-inner transition-all"
            >
              <FcGoogle size={18} />
              <span className="text-white font-medium text-sm">
                Continue with Google
              </span>
            </motion.button>

            <div className="flex items-center gap-3 my-4">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-white/30 text-xs">or</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <motion.button
              onClick={handleDemoAuth}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-emerald-900/30 bg-emerald-900/10 backdrop-blur-md hover:border-emerald-900/50 hover:bg-emerald-900/15 shadow-inner transition-all"
            >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-400/20">
                  <FiPlay size={11} className="text-emerald-300 ml-0.5" />
                </span>
                <span className="text-white font-medium text-sm">
                    Try Live Demo
                </span>
                <span className="text-emerald-300/70 text-xs">
                    No signup
                </span>
            </motion.button>
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-black/30 p-4 text-center">
          <p className="text-white/30 text-xs">
            Secure authentication powered by Firebase
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModel;
