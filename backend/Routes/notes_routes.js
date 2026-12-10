const express = require("express")
const notes_controller = require("../Controllers/notes_controller")
const authMiddleware = require("../Middleware/authMiddleware")
const multer = require("multer")

const routes = express.Router()
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024, files: 1 }
})

routes.use(authMiddleware)
routes.post("/add-note", notes_controller.createNote)
routes.get("/get-notes", notes_controller.getNotes)
routes.put("/update-note/:id", notes_controller.updateNote)
routes.delete("/delete-note/:id", notes_controller.deleteNote)
routes.post("/import-csv", upload.single("file"), notes_controller.importCsv)

module.exports = routes
