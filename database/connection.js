const mongoose = require('mongoose');

const connectDB = async () => {
    const connection = mongoose.connect(process.env.MONGO_URI,{
        dbName : "JWTmern",
    });


if(connection){
    console.log("MongoDB successfully connected")
}
return ;

};

module.exports = connectDB;