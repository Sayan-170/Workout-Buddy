import { useContext } from "react";
import Workoutcontext from "../components/Workoutcontext";
export const useWorkoutContext=()=>{
const context=useContext(Workoutcontext)
if(!context){
    throw Error('useworkoutcontext must be used workoutcontext')
}
return context;
}