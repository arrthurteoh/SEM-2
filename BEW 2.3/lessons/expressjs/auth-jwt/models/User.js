const { Schema, model } = require("mongoose")
const bcrypt = require("bcrypt")

const UserSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minlength: 3,
    maxlength: 50
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
});

UserSchema.pre("save", function(next){
    if(!this.isModified('password')){
        return
    }
    this.password = bcrypt.hashSync(this.password, 10) // replaces the password user input -> into a hashed string
})

UserSchema.methods.comparePassword = function(password){
  return bcrypt.compareSync(password, this.password)
}

const User = model("User", UserSchema)
module.exports = User

