const mongoose = require('mongoose');

const uri = "mongodb+srv://vishalsahu9792316537_db_user:0TNidKofCdtcEqSY@cluster0.9zxdjzq.mongodb.net/";

console.log("Attempting to connect to:", uri);

mongoose.connect(uri)
    .then(() => {
        console.log("SUCCESS: Connected to MongoDB!");
        process.exit(0);
    })
    .catch(err => {
        console.error("ERROR: Could not connect to MongoDB.");
        console.error(err);
        process.exit(1);
    });
