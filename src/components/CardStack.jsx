import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useState } from "react";
import { ProfileCard } from "./ProfileCard";
import { ActionButtons } from "./ActionButtons";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

export default function CardStack({ profiles, onSwipe }) {
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ Handle Like/Pass actions
  const handleSendRequest = async (status, userId) => {
    try {
      // backend expects "interested" or "ignored"
      const routeType = status === "pass" ? "ignored" : "interested";

      const res = await axios.post(
        `${BASE_URL}/request/send/${routeType}/${userId}`,
        {},
        { withCredentials: true }
      );

      console.log("✅ Request successful:", res.data);

      // remove user from Redux feed
      dispatch(removeUserFromFeed(userId));
    } catch (error) {
      // log backend error clearly
      console.error(
        "⚠️ Error sending request:",
        error.response?.data || error.message
      );
    } finally {
      // always go to the next card (even if failed)
      setCurrentIndex((prev) => prev + 1);

      // notify parent if needed
      if (onSwipe) onSwipe(status);
    }
  };

  // ✅ No profiles left
  if (!profiles || profiles.length === 0 || currentIndex >= profiles.length) {
    return <p className="text-gray-400">No more profiles</p>;
  }

  const currentProfile = profiles[currentIndex];

  return (
    <div className="flex flex-col items-center gap-4">
      <ProfileCard profile={currentProfile} />

      <ActionButtons
        onRewind={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
        onPass={() => handleSendRequest("pass", currentProfile._id)}
        onSuperLike={() => handleSendRequest("superlike", currentProfile._id)}
        onLike={() => handleSendRequest("like", currentProfile._id)}
        onBoost={() => console.log("Boost clicked")}
        canRewind={currentIndex > 0}
      />
    </div>
  );
}
