const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        minlength: [3, "minimum length is 3"],
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    password: {
        type: String,
        minlength: [6, "minimum length is 6"],
        required: true
    },

    age: {
        type: Number,
        required: true
    }

});

module.exports = mongoose.model("User", userSchema);