const cors = require("cors")
const express = require("express")
const mongoose = require("mongoose")
const main_routes = require("./Routes/main_route")
const notes_routes = require("./Routes/notes_routes")

const app = express()
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }
        return callback(null, false)
    }
}))
app.use(express.json({ limit: "1mb" }))
app.use("/api", main_routes)
app.use("/api/notes", notes_routes)

app.get("/health", async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            status: "unavailable",
            service: "notesapp-api",
            database: "disconnected"
        })
    }

    try {
        await mongoose.connection.db.admin().ping()
        return res.status(200).json({
            status: "ok",
            service: "notesapp-api"
        })
    } catch (error) {
        return res.status(503).json({
            status: "unavailable",
            service: "notesapp-api",
            database: "unavailable"
        })
    }
})

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Not found"
    })
})

app.use((error, req, res, next) => {
    console.error("Unhandled request error:", error)
    res.status(error.status || 500).json({
        success: false,
        message: process.env.NODE_ENV === "production"
            ? "Unable to complete request"
            : error.message
    })
})

module.exports = app
