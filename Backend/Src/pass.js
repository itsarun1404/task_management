import bcrypt from "bcrypt";

const password = "user2@123";

const hashedPassword = await bcrypt.hash(password, 10);

console.log(hashedPassword);