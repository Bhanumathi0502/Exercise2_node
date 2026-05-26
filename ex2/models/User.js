const mongoose = require('mongoose');
const { Schema } = mongoose;
const userSchema = new Schema({
 name: String,
 email: String,
 profile: {
 type: Schema.Types.ObjectId,
 ref: 'Profile' // References the 'Profile' model
 }
});
module.exports = mongoose.model('User', userSchema);