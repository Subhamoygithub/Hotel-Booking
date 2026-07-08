import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
   
    username: { type: String, required: true },
    email: { type: String,  required: true },
     password: {
      type: String,
    },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    recentSearchedCities: { type: [String], default: [] },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
export default User;
