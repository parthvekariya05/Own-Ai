import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://23010101660:parthvekariya5059@parth.enus6nh.mongodb.net/ownai_db"
    );
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Database Connection Error:", error);
  }
};
