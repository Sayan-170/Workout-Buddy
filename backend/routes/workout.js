const express= require('express')
const workout1 = require('../models/workoutmodel')
const { createwrkout, getdata, getdatabyid, deletedata, updatedata } = require('../controller/workout')

const router= express.Router()

/**
 * Route: /api/workouts
 * description: get all workout
 * access:public
 * parameters:none
 */

router.get('/',getdata)
/**
 * Route: /api/workouts/:id
 * description: get single workout
 * access:public
 * parameters:none
 */

router.get('/:id',getdatabyid)
/**
 * Route: /api/workouts/:id
 * Method:POST
 * description: create a new workout
 * access:public
 * parameters:none
 */

router.post('/',createwrkout)

/**
 * Route: /api/workouts/:id
 * Method:DELETE
 * description: DELETE a new workout
 * access:public
 * parameters:ID
 */

router.delete('/:id',deletedata)

/**
 * Route: /api/workouts/:id
 * Method:PATCH
 * description: UPDATE a new workout
 * access:public
 * parameters:ID
 */

router.patch('/:id',updatedata)
module.exports=router