import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

// const[firstName , setFirstName] = useState("");
// const[lastName , setLastName] = useState("") ;

// console.log(firstName);
// console.log(lastName);


//   function  changeFirstNameHandler(event) {
//   //   console.log("printing first name")
//   // console.log(event.target.value);
//     setFirstName(event.target.value) ;
//   }

//   function  changeLastNameHandler(event) {
//   //   console.log("printing first name")
//   // console.log(event.target.value);
//   setLastName(event.target.value);
// }


const [formData , setFormData] = useState( {firstName: "" , lastName : "" , email : "" , comment : ""  , isVisible : true , mode : "" , favCar : ""}) ;
console.log(formData);

function changeHandler (event)  {
   const {name , value , checked , type } = event.target
setFormData(prevFormData => {
  return {
    ...prevFormData ,
    [name] : type === "checkbox" ? checked : value

  }

});

}


function submitHandler(event) {
event.preventDefault();
//  print
console.log("finally printing the entireform ka data ......")
console.log(formData)
}



  return (
    <div className="App">
      <form onSubmit = {submitHandler}>
        <input
        type="text" 
        placeholder='first name'
        onChange={changeHandler}
        name='firstName'
        value = {formData.firstName}
        />


        <br/>
        



          <input
        type="text" 
        placeholder='last name'
        onChange={changeHandler}
        name='lastName'
        value = {formData.lastName}
        />


        <br/>
    <input
     type="email"
     placeholder="Enter your email here"
     onChange={changeHandler}
     name="email"
     value={formData.email}
     /> 

     <br/>
     <br/>

     <textarea
     placeholder="enter your comments here"
     onChange={changeHandler}
     name="comment"
     value={formData.comment}
     />


     <br/>
     <br/>

     <input
     type = "checkbox"
     onChange={changeHandler}
     name="isVisible"
     id="isVisible"
     checked  = {formData.isVisible}
    />
    
    <label htmlFor='isVisible'> Am I visible ?</label>

    <br/>
    <br/>

    <input
    type="radio"
    onChange={changeHandler}
    name="mode"
     value="online-mode"
     id="online-mode"
     checked = {formData.mode === "online-mode"}
     />

     <label htmlFor='online-mode'> Online mode</label>

<br/>
    <br/>

    <input
    type="radio"
    onChange={changeHandler}
    name="mode"
     value="offline-mode"
     id="offline-mode"
     checked = {formData.mode === "offline-mode"}
     />

<label htmlFor='offline-mode'> Offline mode</label>

<br>
</br>

<select
name="favCar"
id="favCar"
value={formData.favCar}
onChange={changeHandler}
>

<option value="scorpio">scorpio</option>
<option value="fortuner">fortuner</option>
<option value="tharr">tharr</option>
<option value="legender">legender</option>
<option value="defender">defender</option>

</select>


<br/>
<br/>

<button>submit</button>







      </form>
    </div>
  );
}

export default App;
