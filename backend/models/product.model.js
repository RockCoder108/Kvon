import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
});

export default mongoose.model("Product", productSchema);
