const mongoose = require('mongoose');
const { Schema } = mongoose;
const profileSchema = new Schema({
 bio: String,
 website: String,
 user: {
 type: Schema.Types.ObjectId,
 ref: 'User' // References the 'User' model (optional, but useful)
 }
});
module.exports = mongoose.model('Profile', profileSchema);