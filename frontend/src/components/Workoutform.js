import React, { useState } from 'react'
import { useWorkoutContext } from '../hook/useWorkoutContext'

function Workoutform() {

  const {dispatch}=useWorkoutContext()
    const [title,settitle]=useState('')
    const [load,setload]=useState('')
    const [reps,setreps]=useState('')
    const[error,seterr]=useState(null)
    const [empty,setempty]=useState([])

 const handlesubmit=async(e)=>{
        e.preventDefault()
        const workout ={title,load,reps}
        const response=await fetch('/api/workouts',{
            method:'POST',
            body: JSON.stringify(workout),
            headers:{
                'Content-Type':'application/json'
            }
        })
        const json=await response.json();
        if (!response.ok) {
              seterr(json.error)
              setempty(json.empty)
              return
        }else{
        seterr(null)
        settitle('')
        setload('')
        setreps('')
        setempty([])
        console.log('New Workout added',json);
        dispatch({
          type:'CREATE_WORKOUT',
          payload:json
        })
      }

    }

  return (
   

    <div>
      <form className='form'onSubmit={handlesubmit}>
        <h3>Add a new workout</h3>

        <label>Excerise Title:</label>
        <input type='text' value={title} onChange={(e)=>{settitle(e.target.value)}}
        className={empty.includes('title')?'error':''}
        />

        <label>Load:</label>
        <input type='number' value={load} onChange={(e)=>{setload(e.target.value)}}
        className={empty.includes('load')?'error':''}
        />

        <label>Reps:</label>
        <input type='number' value={reps} onChange={(e)=>{setreps(e.target.value)}}
        className={empty.includes('reps')?'error':''}/>
        <br/>
        <button type='submit'>Add workout</button>

      </form>
      {error && (
  <div className="error-box">
    {error}
  </div>
)}
    </div>
  )
}

export default Workoutform
