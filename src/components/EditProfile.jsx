import { useState, useEffect } from "react";
import { Save, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

export default function EditProfile({ onSave, onCancel }) {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    about: "",
    skills: "",
    photoUrl: "",
  });

  // For reverting if cancel is clicked
  const [originalData, setOriginalData] = useState(null);

  // ✅ Notification state (auto hides)
  const [notification, setNotification] = useState({ message: "", type: "" });

  // show notification for 3s
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: "", type: "" });
    }, 3000);
  };

  // ✅ Sync Redux user data
  useEffect(() => {
    if (user) {
      const data = {
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        age: user.age || "",
        gender: user.gender || "",
        about: user.about || "",
        skills: user.skills?.join(", ") || "",
        photoUrl: user.photoUrl || "",
      };
      setFormData(data);
      setOriginalData(data);
    }
  }, [user]);

  // ✅ Save profile to backend
  const saveProfile = async () => {
    try {
      const updatedData = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      const res = await axios.patch(`${BASE_URL}/profile/edit`, updatedData, {
        withCredentials: true,
      });

      dispatch(addUser(res?.data?.data));
      if (onSave) onSave(res?.data?.data);

      showNotification(res?.data?.message || "Profile updated successfully!", "success");
    } catch (error) {
      console.error("❌ Error updating profile:", error);
      showNotification("Failed to update profile. Please try again.", "error");
    }
  };

  // 🖊️ Input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🖱️ Save button
  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveProfile();
  };

  // ❌ Cancel button
  const handleCancel = () => {
    if (originalData) setFormData(originalData);
    showNotification("Profile editing cancelled.", "info");
    if (onCancel) onCancel();
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-500 via-rose-400 to-orange-400 flex items-center justify-center p-4">
      {/* ✅ Notification popup */}
      {notification.message && (
        <div
          className={`fixed top-6 z-50 px-5 py-3 rounded-2xl shadow-xl text-white text-center transition-all duration-500 ${
            notification.type === "success"
              ? "bg-green-500"
              : notification.type === "error"
              ? "bg-red-500"
              : "bg-gray-700"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="w-full max-w-md bg-white/20 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/30 transition-all duration-300 hover:shadow-pink-400/30">
        {/* Profile Image */}
        <div className="relative h-64 flex flex-col items-center justify-center bg-gradient-to-tr from-rose-500 to-pink-500">
          <img
            src={
              formData.photoUrl ||
              "https://via.placeholder.com/150?text=Profile+Photo"
            }
            alt="Profile"
            className="w-36 h-36 rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <h2 className="text-2xl font-bold text-white text-center mb-4 tracking-wide">
            Edit Profile
          </h2>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          {/* 📸 Photo URL below last name */}
          <input
            type="text"
            name="photoUrl"
            value={formData.photoUrl}
            onChange={handleChange}
            placeholder="Enter Photo URL"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <div className="flex gap-3">
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Age"
              className="w-1/2 px-4 py-3 rounded-2xl bg-white/70 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-1/2 px-4 py-3 rounded-2xl bg-white/70 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Write something about yourself..."
            rows={3}
            className="w-full px-4 py-3 rounded-2xl bg-white/70 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="Skills (comma-separated)"
            className="w-full px-4 py-3 rounded-2xl bg-white/70 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/50 text-gray-700 rounded-2xl hover:bg-white/70 transition"
            >
              <X size={18} /> Cancel
            </button>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-2xl hover:opacity-90 transition"
            >
              <Save size={18} /> Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
