import dotenv from "dotenv";
import path from "path";

const envFile = process.env.NODE_ENV === "local" ? ".env.local" : ".env.demo";

dotenv.config({ path: path.resolve(process.cwd(), "Environment", envFile) });