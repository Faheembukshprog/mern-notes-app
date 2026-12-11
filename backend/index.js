require("dotenv").config()

const mongoose = require('mongoose')
const { loadConfig } = require("./config")

let config
try {
    config = loadConfig(process.env)
} catch (error) {
    console.error(`Startup configuration error: ${error.message}`)
    process.exit(1)
}

const app = require("./app")

const start = async () => {
    try {
        await mongoose.connect(config.mongoUri)
        const server = app.listen(config.port, "0.0.0.0", () => {
            console.log(`Notes API listening on port ${config.port}`)
        })

        let shutdownStarted = false
        const shutdown = async (signal) => {
            if (shutdownStarted) return
            shutdownStarted = true
            console.log(`Received ${signal}; shutting down gracefully`)

            server.close(async (error) => {
                try {
                    await mongoose.disconnect()
                } catch (disconnectError) {
                    console.error("Failed to disconnect from MongoDB:", disconnectError.message)
                    process.exitCode = 1
                }
                if (error) {
                    console.error("HTTP server shutdown failed:", error.message)
                    process.exitCode = 1
                }
                process.exit()
            })
        }

        process.once("SIGINT", () => shutdown("SIGINT"))
        process.once("SIGTERM", () => shutdown("SIGTERM"))
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message)
        process.exit(1)
    }
}

start()