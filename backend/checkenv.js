require('dotenv').config();
console.log('MONGO_URI:', process.env.MONGO_URI ? 'SET (length: ' + process.env.MONGO_URI.length + ')' : 'NOT SET');
console.log('Raw URI starts with:', process.env.MONGO_URI ? process.env.MONGO_URI.substring(0, 30) + '...' : 'N/A');
