import mongoose from 'mongoose';

import {DB_URI, NODE_ENV} from '../config/env.js'


if(!DB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.<development/production>.local');
}
const connectToDatabase = async () => {
      try {
       await mongoose.connect(DB_URI);// pause the function until the promise resolves or rejects
          // mongoose.connect(DB_URI) it returns a promise
       console.log(`Connected to Database in ${NODE_ENV} mode`)

      }
    catch(e) {
        console.error('Error connecting to database ', e);
        // eslint-disable-next-line no-undef
        process.exit(1);
    }
}
export default connectToDatabase;


