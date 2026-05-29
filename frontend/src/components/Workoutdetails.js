import React from 'react'
import { useWorkoutContext } from '../hook/useWorkoutContext'


// data fns
import formatDistanceToNow from 'date-fns/formatDistanceToNow'

function Workoutdetails({workout}) {

const {dispatch}=useWorkoutContext();
const handleclick=async()=>{
  console.log(workout._id)
  const response=await fetch('/api/workouts/'+workout._id,{
    method:'DELETE'
  })

  const json =await response.json()

  if(response.ok){
    dispatch({
      type:"DELETE_WORKOUT",
      payload:json
    })
  }
}


  return (
    <div className='wdetails'>
        <h4>{workout.title}</h4>
        <p><strong>Load (in Kgs):</strong>{workout.load}</p>
        <p><strong>Reps:</strong>{workout.reps}</p>
        <p>{formatDistanceToNow(new Date(workout.createdAt),{addSuffix:true})}</p>
        <span onClick={handleclick} className='material-symbols-outlined'>delete</span>
    </div>
  )
}

export default Workoutdetails
