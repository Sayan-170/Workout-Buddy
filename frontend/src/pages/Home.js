import React, { useEffect } from 'react'
import Workoutdetails from '../components/Workoutdetails'
import Workoutform from '../components/Workoutform'
import { useWorkoutContext } from '../hook/useWorkoutContext'


function Home() {
    // use state
    // const [workout,setworkout]=useState(null)
   const {workouts,dispatch}=useWorkoutContext()
    useEffect(()=>{
        const fetchworkout=async()=>{
            const res=  await fetch('/api/workouts/')
            const json =await res.json()

            if(res.ok){

              dispatch({
                type:'SET_WORKOUT',
                payload: json
              })
              // usestate
                // setworkout(json)
            }
            
        }
        fetchworkout()
    },[dispatch])
  return (
    <div className='home'>
      <div className='workouts'>
        {
            workouts&& workouts.map((workot)=>{
              return(
              // return  <p key={workot._id}>{workot.title}</p>
              <Workoutdetails key={workot._id} workout={workot}/>
              )
            })
        }
        
      </div>
      <Workoutform/>
    </div>
  )
}

export default Home
