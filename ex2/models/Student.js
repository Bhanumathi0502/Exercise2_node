const mongoose = require('mongoose');
const { Schema } = mongoose;
const studentSchema = new Schema({
 name: String,
 courses: [{
 type: Schema.Types.ObjectId,
 ref: 'Course' // Array of references to the 'Course' model
 }]
});
module.exports = mongoose.model('Student', studentSchema);