import mongoose from "mongoose";

const MONGODB_URL = (process.env.MONGODB_URL || process.env.MONGODB_URI || "") as string;

if (!MONGODB_URL) {
    throw new Error("MONGODB_URL or MONGODB_URI is missing in environment variables");
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null,
    };
}

async function connectDb() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {

        cached.promise = mongoose.connect(MONGODB_URL).then((mongoose) => mongoose.connection);
    }

    cached.conn = await cached.promise;
    return cached.conn;
}

export default connectDb;