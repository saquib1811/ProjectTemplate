const mongoose = require('mongoose');

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('mongo db connected')
    }catch(e){
        console.log('error in connection',e.message);
        process.exit(1);
    }
}

module.exports = connectDb;