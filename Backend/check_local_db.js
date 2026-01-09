const mongoose = require('mongoose');

const uri = 'mongodb://localhost:27017/event-dashboard';
console.log('Testing connection to local MongoDB...');

mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 })
    .then(() => {
        console.log('SUCCESS: Local MongoDB is running!');
        process.exit(0);
    })
    .catch((err) => {
        console.log('FAIL: Could not connect to local MongoDB.');
        process.exit(1);
    });
