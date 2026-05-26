const mongoose = require('mongoose');
const { Schema } = mongoose;
const courseSchema = new Schema({
 title: String,
 students: [{
 type: Schema.Types.ObjectId,
 ref: 'Student' // Array of references to the 'Student' model
 }]
});
module.exports = mongoose.model('Course', courseSchema);