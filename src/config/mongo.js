import mongoose from "mongoose";

export const connectMongo = async () => {

  try {

    await mongoose.connect(
      "mongodb+srv://<<user>>:<<password>>@cluster0.g1c02er.mongodb.net/?appName=Cluster0"
    );

    console.log("MongoDB Atlas conectado");

  } catch (error) {

    console.error("Error conectando MongoDB Atlas:", error);

  }

};
