//  export default function ToDo({task,isDone}){
//     if(isDone){
//         return<li>Finish:{task}</li>
//     }
//     return<li>Work On : {task}</li>
// }
//  export default function ToDo({task,isDone}){
//    return(
//     <li>{isDone? "Finish" : " Work-on"}:{task}</li>
//    )

// }
// export default function ToDo({ task, isDone }) {
//     return (
//         <li>{isDone && 'Done'}:{task}</li>
//     )

// }
export default function ToDo({task,isDone}){
   return(
    <li>{isDone ||'Work-on-it'}:{task}</li>
   )
    
}