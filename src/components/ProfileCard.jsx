import { useState } from "react";
import { Heart, Info } from "lucide-react";

export function ProfileCard({ profile }) {
  const [showDetails, setShowDetails] = useState(false);

  if (!profile) return null;

  // Handle image gracefully (backend sends only photoUrl)
  const image = profile.photoUrl || "https://via.placeholder.com/400";

  // Combine first and last name safely
  const fullName = `${profile.firstName || ""} ${profile.lastName || ""}`.trim();
  const { age, gender, about, skills } = profile;
  return (
    <div className="relative w-full max-w-md h-[70vh] bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
      <img
        src={image}
        alt={`${fullName}`}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Profile Info */}
      <div className="absolute bottom-0 p-5 text-white">
        <h2 className="text-3xl font-bold">
          {fullName || "Unknown User"}
        </h2>
        <p className="text-white/80 mt-1 text-base">
          {age ? `Age: ${age}` : ""}
        </p>
        <p className="text-white/80 mt-1 text-base">
          {gender ? `Gender: ${gender}` : ""}
        </p>
        <p className="text-white/80 mt-1 text-base">
          {skills ? `Skill: ${skills}` : ""}
        </p>
        <p className="text-white/80 mt-1 text-base">
          {"about : " + about || "I am using Tinder."}
        </p>

      </div>

      {/* Buttons overlay */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button className="bg-pink-500 hover:bg-pink-600 text-white p-2 rounded-full">
          <Heart size={20} />
        </button>
      </div>
    </div>
  );
}
