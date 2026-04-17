const express=require('express');
const router=express.Router();
const authRoutes = require('./auth.routes');
const approutes=require('./app.routes');
 


router.use('/auth',authRoutes);
router.use('/allpoin',approutes);

module.exports=router;