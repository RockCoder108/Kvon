import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Vendor", vendorSchema);
