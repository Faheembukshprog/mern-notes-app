require("dotenv").config()

const mongoose = require("mongoose")
const User_model = require("../Models/UserModel")

const [role, rawEmail] = process.argv.slice(2)
const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : ""

const run = async () => {
    if (!["user", "admin"].includes(role) || !email) {
        throw new Error("Usage: npm run set-role -- <user|admin> <email>")
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI must be configured in backend/.env or the environment.")
    }

    await mongoose.connect(process.env.MONGO_URI)
    const result = await User_model.updateOne({ email }, { $set: { role } })
    if (result.matchedCount === 0) {
        throw new Error(`No account found for ${email}. Sign up that user first.`)
    }

    console.log(`Updated ${email} role to ${role}. Sign out and sign in again to refresh the UI.`)
}

run()
    .catch((error) => {
        console.error(error.message)
        process.exitCode = 1
    })
    .finally(async () => {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect()
        }
    })
