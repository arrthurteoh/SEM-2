const { Schema, model } = require("mongoose")
const bcrypt = require("bcrypt")

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
})

userSchema.pre("save", function(next){
    if(!this.isModified('password')){
        return
    }
    this.password = bcrypt.hashSync(this.password, 10) // replaces the password user input -> into a hashed string
})

userSchema.methods.comparePassword = function(password){
    return bcrypt.compareSync(password, this.password)
}

const User = model("User", userSchema)
module.exports = User