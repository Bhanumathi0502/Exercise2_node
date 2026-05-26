const mongoose = require('mongoose');
const { Schema } = mongoose;
const bookSchema = new Schema({
 title: String,
 isbn: String,
 author: {
 type: Schema.Types.ObjectId,
 ref: 'Author' // Reference to the 'Author' model
 }
});
module.exports = mongoose.model('Book', bookSchema);