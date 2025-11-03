const mongoose = require("mongoose") ;

require("dotenv").config() ;


const dbConnect = () => {
    mongoose.connect(process.env.DATADASE_URL ,  {
        useNewUrlParser : true ,
        useUnifiedTopology : true ,
    })

    .then (() => console.log("DB ka connection is successful"))
    .catch( (error) => {
        console.log("Issue is in DB connection") ;
        console.error(error.message) ;
        // iska matlab kya hai ?
        process.exit(1) ;
    }) ;
}

module.exports = dbConnect ;