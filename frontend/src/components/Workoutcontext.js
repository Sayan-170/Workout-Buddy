import React, { createContext, useReducer } from 'react'

export const Workoutcontext= createContext()

const workoutreducer=(state,action)=>{
    switch(action.type){
        case 'SET_WORKOUT':
            return{
                workouts: action.payload
            }
        case 'CREATE_WORKOUT':
            return{
                workouts: [action.payload,...state.workouts]
            }
        // case 'DELETE_WORKOUT':
        //     return {
        //         ...state,
        //         workouts:state.workouts.filter((each)=>each._id!==action.payload._id)

        //     }
        case 'DELETE_WORKOUT':
    return {
        ...state,
        workouts: action.payload.data
    }
        default:
            return state
    }
}





export const WorkoutContextProvider=({children})=> {

    const [state, dispatch]=useReducer(workoutreducer,{
    workouts:null
})
  return (
    <Workoutcontext.Provider value={{...state,dispatch}}>
        {children}
    </Workoutcontext.Provider>
  )
}

export default Workoutcontext
