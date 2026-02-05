import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    gender: {
        type: String
    },
    description: {
        type: String, 
        required: true
    }
})

const User = mongoose.model('User', userSchema)
export default User;
