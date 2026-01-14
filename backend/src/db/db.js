const mongoose = require('mongoose')

function connectDB(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log('connected to DB')
    })
    .catch((err)=>{
        console.log('error connecting to mongodb')
    })
}

module.exports = connectDB
