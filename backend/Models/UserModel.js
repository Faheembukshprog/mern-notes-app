const mongoose = require('mongoose')

const user_schema = mongoose.Schema({
    
    username :{
        type : String,
        required :true
    },
    email : {
        type : String,
        required :true,
        unique :true
    },
    password:{
        type : String,
        required :true
    },
    role:{
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
})

const user_model = mongoose.model("User",user_schema)

module.exports = user_model