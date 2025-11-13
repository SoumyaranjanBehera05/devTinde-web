import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { setRequests } from "../utils/requestSlice";
import { Heart } from "lucide-react";

const Requests = () => {
  const requests = useSelector((state) => state.requests);
  const dispatch = useDispatch();
  const [removing, setRemoving] = useState(null);

  // ✅ Fetch pending requests
  const fetchRequests = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/requests/received`, {
        withCredentials: true,
      });
      dispatch(setRequests(res.data.data));
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // ✅ Accept / Reject
  const reviewRequest = async (status, _id) => {
    try {
      setRemoving(_id);
      await new Promise((r) => setTimeout(r, 200));

      await axios.post(
        `${BASE_URL}/request/review/${status}/${_id}`,
        {},
        { withCredentials: true }
      );

      await fetchRequests();
      setRemoving(null);
    } catch (error) {
      console.error("Error reviewing request:", error);
      setRemoving(null);
    }
  };

  // 🩶 Empty state
  if (!requests || requests.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center px-6 py-10 bg-black text-white min-h-screen">
        <div className="text-center">
          <div className="relative mx-auto w-28 h-28 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
            <Heart className="w-14 h-14 text-white drop-shadow-md" />
          </div>
          <h2 className="text-3xl font-semibold mt-6">No matches yet 💔</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Start swiping to find your perfect match!
          </p>
        </div>
      </div>
    );
  }

  // 💖 Request Cards
  return (
    <div className="flex-1 px-4 py-6 md:px-8 bg-black min-h-screen text-white">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">
          Received Requests 
        </h2>

        <div className="space-y-6">
          {requests.map((req, index) => {
            const user = req.fromUserId || {};

            return (
              <div
                key={req._id || index}
                className={`rounded-3xl p-6 shadow-xl border border-gray-700 
                bg-white/10 backdrop-blur-md transition-all duration-500 
                hover:scale-[1.02] hover:border-pink-400 ${
                  removing === req._id
                    ? "opacity-0 scale-95"
                    : "opacity-100 scale-100"
                }`}
              >
                <div className="flex items-center gap-4 flex-wrap">
                  {/* Profile Image */}
                  <img
                    src={
                      user.photoUrl ||
                      user.photos?.[0] ||
                      "https://via.placeholder.com/100"
                    }
                    alt={`${user.firstName || ""} ${user.lastName || ""}`}
                    className="w-20 h-20 rounded-full object-cover border-2 border-pink-400 shadow-md"
                  />

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-2xl text-white">
                      {`${user.firstName || ""} ${user.lastName || ""}`}
                    </h3>
                    <div className="text-gray-300 text-sm space-y-1 mt-1">
                      {user.age && <p>Age: {user.age}</p>}
                      {user.gender && <p>Gender: {user.gender}</p>}
                      {user.location && <p>Location: {user.location}</p>}
                      {user.skills && user.skills.length > 0 && (
                        <p>
                          Skills:{" "}
                          <span className="text-pink-400 font-medium">
                            {user.skills.join(", ")}
                          </span>
                        </p>
                      )}
                      {user.about && (
                        <p className="italic text-gray-400 text-sm mt-2">
                          “{user.about}”
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-6 justify-center">
                  <button
                    onClick={() => reviewRequest("accepted", req._id)}
                    className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-semibold hover:scale-105 transition-transform shadow-md"
                  >
                    Accept 
                  </button>
                  <button
                    onClick={() => reviewRequest("rejected", req._id)}
                    className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-full font-semibold hover:scale-105 transition-transform shadow-md"
                  >
                    Reject 
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Requests;
