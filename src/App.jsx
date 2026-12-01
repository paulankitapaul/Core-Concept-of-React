import ToDo from './ToDo';

import './App.css';
import Singer from '../Singer';
import Actor from '../Actor';
import Books from './Books';

function App() {

 const singers = [
  {id:1,name:"Dr.Mahfuzur",age:68},
  {id:2,name:"Eva Rahman",age:38},
  {id:3,name:"Shuvro Dev",age:58},
  {id:4,name:"pritom",age:28},
 ]
 const books = [
  {id:1,name:'Bangla'},
  {id:2,name:'English'},
  {id:3,name:'ICT'},
  {id:4,name:'Science'},
 ]
 const actors = ['sakid','shah','sharuf']
  return (
    <>
      <section id="center">
        
        <div>
          <h1>Get started</h1>
          <p>
            Vite + React
          </p>
        </div>
        <Books books ={books}></Books>
        {
          actors.map((actor=><Actor actor={actor}></Actor>))
        }
        {
          singers.map((singer=><Singer singer = {singer}></Singer>))
        }
        {/* <Person></Person>
        <Person></Person>
        <Person></Person>
        <Person></Person>
        <Student grade="8" score="80"></Student>
        <Student grade="9" score="90"></Student>
        <Student></Student>
        <Developer></Developer>
        <Device name="laptop" price="55k"></Device>
        <Device name="mobile" price="17k"></Device>
        <Device name="watch" price="3k"></Device>
        <Device></Device> */}
        <ToDo task="Learn React" isDone={true}></ToDo>
        <ToDo  task="Props Learning" isDone={false}></ToDo>
        <ToDo  task="Learn JSx" isDone={false}></ToDo>
       
       
      </section>

      
    </>
  )
}
//  const{grade,score}= {grade: '9', score: '90'}
function Person(){
  const age = 25;
  const money = 40;
  const person = {name:'Ankita',age:25}
  return <h3> Iam {person.name} with age: {age + money} </h3>
  
}
function Student({grade=0,score=0}){
  console.log(grade,score);
  return(
  <div className='student'>
    <h3>This is a student</h3>
    <p>Grade:{grade} </p>
    <p>Score:{score}</p>
  </div>
  )
}
function Developer(){
  const developerStyle = {
    margin:'20px',
    border:'2px solid tomato',
    borderRadius:'20px',
    padding:'20px'
  }
  
  return(
<div style={developerStyle}>
  <p>Devo Devo</p>
  <p>Coding</p>
</div>
  )
}
function Device(props){
  // console.log(props);
  return<h2> This device:{props.name} 
    price:{props.price}
  </h2>
}

export default App
