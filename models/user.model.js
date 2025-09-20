// Import the mongoose library to interact with MongoDB
import mongoose from "mongoose";

// Define the schema (blueprint) for the User collection
const userSchema = new mongoose.Schema({
        // 'name' field configuration
        name: {
            type: String,                        // Data type is String
            required: [true, 'User Name is required'], // Validation: must provide a name (custom message)
            trim: true,                          // Removes whitespace from both ends before saving
            minlength: 5,                        // Minimum allowed length for the name
            maxlength: 50,                       // Maximum allowed length for the name
        },

        // 'email' field configuration
        email: {
            type: String,                        // Data type is String
            required: true,                      // Validation: email is required
            unique: true,                        // Each email must be unique in the collection
            trim: true,                          // Removes whitespace
            lowercase: true,                     // Converts the email to lowercase before saving
            match: [/\S+@\S+\.\S+/, 'Please fill a valid email address'], // Regex to validate email format
        },

        // 'password' field configuration
        password: {
            type: String,                        // Data type is String
            required: [true, 'Password is required'], // Validation: must provide a password (custom message)
            trim: true,                          // Removes whitespace
            minlength: 5,                        // Minimum allowed length for the password
        }
    },
    {
        // Adds createdAt and updatedAt fields automatically to documents
        timestamps: true
    });

// Create the model from the schema
// 'User' model will correspond to the 'users' collection in MongoDB
const User = mongoose.model("User", userSchema);

// Export the User model so it can be used in other files
export default User;
