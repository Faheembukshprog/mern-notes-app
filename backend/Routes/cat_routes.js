const cat_controllers = require("../Controllers/notes_category_controller")
const authMiddleware = require("../Middleware/authMiddleware")
const express = require("express")
const requireRole = require("../Middleware/roleMiddleware")

const route = express.Router()

route.use(authMiddleware)
route.get("/get-cat",cat_controllers.get_cat)
route.post("/add-cat", requireRole("admin"), cat_controllers.add_cat)
route.put("/update_cat/:id", requireRole("admin"), cat_controllers.update_api)
route.delete("/delete_cat/:id", requireRole("admin"), cat_controllers.delete_api)


module.exports = route