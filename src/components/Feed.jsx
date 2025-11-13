import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import CardStack from "./CardStack";
import { Heart } from "lucide-react";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const getFeed = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
      console.log("✅ Backend response:", res.data);
      dispatch(addFeed(res.data.data || []));
    } catch (err) {
      console.error("❌ Error fetching feed:", err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  const handleSwipe = async (direction) => {
    console.log("Swiped:", direction);
    await getFeed();
  };

  const profiles = Array.isArray(feed) ? feed : feed?.data || [];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 h-screen w-full">
      {isLoading ? (
        <p className="text-gray-500 text-lg animate-pulse">Loading feed...</p>
      ) : profiles.length > 0 ? (
        <CardStack profiles={profiles} onSwipe={handleSwipe} />
      ) : (
        <div className="flex flex-col items-center justify-center space-y-4 animate-fadeIn">
          <Heart className="w-16 h-16 text-pink-500 animate-bounce" />
          <p className="text-gray-400 text-xl font-semibold">
            No more profiles to show
          </p>
          <p className="text-gray-400 text-center max-w-xs">
            Check back later or update your preferences to see more matches!
          </p>
        </div>
      )}
    </div>
  );
};

export default Feed;
