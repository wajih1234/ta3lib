const express=require('express');
const { protect } = require("../middleware/auth.middleware");
const {makeappoi,getappoints,updateMyAppointment,getusers,getallappoints} =require( "../controllers/app.controller");
const { deleteuser } =require( "../controllers/auth.controller.js");

const router = express.Router();
//user
router.post('/appoin',protect,makeappoi);
router.get('/getappoin',protect,getappoints);
router.put("/upd/:id", protect, updateMyAppointment);
// admin
router.get('/getusers',protect,getusers);
router.get('/getallapoi',protect,getallappoints);
router.delete("/deleteuser/:id", protect, deleteuser);
module.exports = router;