const {Schema, model} = require("mongoose")

const ShowSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    creator: {
        type: String,
        required: true
    },
    premiere_year: {
        type: Number,
        required: true
    },
    end_year: Number,
    seasons: {
        type: Number,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    },
})

const Show = model('Show', ShowSchema);
module.exports = Show;


