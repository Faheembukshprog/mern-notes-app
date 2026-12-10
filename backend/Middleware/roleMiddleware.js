const User_model = require("../Models/UserModel")

const requireRole = (...allowedRoles) => (req, res, next) => {
    if (!req.user?.userId) {
        return res.status(403).json({
            success: false,
            message: "You do not have permission to perform this action"
        })
    }

    return User_model.findById(req.user.userId)
        .select("role")
        .lean()
        .then((user) => {
            if (!user || !allowedRoles.includes(user.role || "user")) {
                return res.status(403).json({
                    success: false,
                    message: "You do not have permission to perform this action"
                })
            }
            req.user.role = user.role || "user"
            return next()
        })
        .catch((error) => {
            console.error("Role authorization failed:", error)
            return res.status(500).json({
                success: false,
                message: "Unable to verify user permissions"
            })
        })
}

module.exports = requireRole
