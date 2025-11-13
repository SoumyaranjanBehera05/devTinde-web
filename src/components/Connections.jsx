import { MessageCircle, Heart, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { addConnections } from "../utils/connectionSlice";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const BASE_URL = "http://localhost:2306";

export default function Connections() {
  const dispatch = useDispatch();
  const [expandedIndex, setExpandedIndex] = useState(null);
  const connections = useSelector(
    (state) => state.connections || [],
    shallowEqual
  );

  const fetchConnections = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/connections`, {
        withCredentials: true,
      });
      console.log("Fetched connections:", res.data.data);
      dispatch(addConnections(res.data.data));
    } catch (error) {
      console.error("Error fetching connections:", error);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections || connections.length === 0) {
    return (
      <div className="flex items-center justify-center bg-black min-h-screen text-white px-6 py-10">
        <div className="text-center">
          <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-r from-pink-500/40 to-purple-600/40 backdrop-blur-xl rounded-full flex items-center justify-center animate-pulse shadow-lg">
            <Heart className="w-10 h-10 sm:w-14 sm:h-14 text-pink-400 drop-shadow" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mt-6">No matches yet 💔</h2>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Start swiping to find your perfect match!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 px-3 sm:px-6 py-8 bg-black min-h-screen text-white">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-8 sm:mb-10 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-md">
          Your Matches 💞
        </h2>

        <div className="space-y-5 sm:space-y-6">
          {connections.map((match, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={match._id || index}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`relative overflow-hidden rounded-3xl p-4 sm:p-5 backdrop-blur-md bg-white/5 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 cursor-pointer ${
                  isExpanded ? "scale-[1.02] bg-white/10" : "hover:scale-[1.01]"
                }`}
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* Profile Image */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={
                        match.photoUrl ||
                        match.photos?.[0] ||
                        "/placeholder.svg?height=80&width=80"
                      }
                      alt={`${match.firstName || ""} ${match.lastName || ""}`}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-pink-500/60 shadow-lg"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-2 border-black flex items-center justify-center">
                      <Heart className="w-3 h-3 text-white fill-current" />
                    </div>
                  </div>

                  {/* Match Info */}
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-semibold text-base sm:text-lg text-white truncate">
                      {`${match.firstName || ""} ${match.lastName || ""}`}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {match.gender
                        ? `${match.gender.charAt(0).toUpperCase()}${match.gender.slice(1)}`
                        : "Gender not specified"}
                    </p>
                    <p className="text-sm text-gray-400">
                      {match.age ? `Age: ${match.age}` : "Age not available"}
                    </p>
                    {match.about && !isExpanded && (
                      <p className="text-xs text-gray-500 mt-1 italic line-clamp-1">
                        “{match.about}”
                      </p>
                    )}
                    <p className="text-xs text-pink-400 mt-1 font-medium">
                      You matched 💘
                    </p>
                  </div>

                  {/* Expand Icon */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedIndex(isExpanded ? null : index);
                    }}
                    className="text-gray-400 hover:text-pink-400 transition"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 border-t border-white/10 pt-3 text-sm text-gray-300 space-y-2"
                    >
                      <p>
                        <span className="text-pink-400 font-semibold">About:</span>{" "}
                        {match.about || "No bio available"}
                      </p>
                      {match.skills && match.skills.length > 0 && (
                        <p>
                          <span className="text-pink-400 font-semibold">Skills:</span>{" "}
                          {match.skills.join(", ")}
                        </p>
                      )}
                      {match.location && (
                        <p>
                          <span className="text-pink-400 font-semibold">Location:</span>{" "}
                          {match.location}
                        </p>
                      )}
                      <div className="pt-2 flex justify-center">
                        <button
                          aria-label={`Chat with ${match.firstName || "user"}`}
                          className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
                        >
                          <MessageCircle className="w-5 h-5" />
                          <span>Chat</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
