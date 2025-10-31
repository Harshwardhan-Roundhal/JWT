const express = require('express')
const cors = require('cors');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes')
const connectDB = require('./database/connection')

dotenv.config();
connectDB();

const app = express()
const PORT = process.env.PORT || 8000


app.use(express.json());


//frontend part
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use('/user',userRoutes);



app.listen(PORT,()=>{
    console.log(`Server is listening at port ${PORT}`);  
})
