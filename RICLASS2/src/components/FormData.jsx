import { useState } from "react";


 function FormData(){
    const[firstName,setFirstName] = useState("");
    const[lastName,setlastName] = useState("");
    const[emailAdrees,setemailAdrees] = useState("");
    const[myCountry,setMyCountry]=useState("");
    const[streetAdrees,setStreetAdrees]=useState("")
    const [city,setCity]=useState("");
    
    
    // setFirstName
     function firstNameHandler(e){
      setFirstName(e.target.value);
     }
    
    //  setlastName
     function lastNameHandler(e){
      setlastName(e.target.value);
     }
    
     // emailAdreesHandler
     function emailAdreesHandler(e){
     setemailAdrees(e.target.value);
     }
    
     // myCountry
     function myCountryHandler(e){
      setMyCountry(e.target.value)
    
     }
    
     // setStreetAdrees
     function streetAdreesHandler(e){
      setStreetAdrees(e.target.value)
     }
    
    
     // setCity
     function cityHandler(e){
    setCity(e.target.value)
     }
     console.log(firstName,lastName,emailAdrees,myCountry,streetAdrees,city)
    return (
         <div>
      
      <form >
        <label  htmlFor='firstName'> First Name : </label>
        <input type="text" placeholder='Pranay' id='firstName' onChange={firstNameHandler} value={firstName}/>
        <br />

        <label  htmlFor='lastName'> Last Name : </label>
        <input type="text" placeholder='Gupta' id='lastName' onChange={lastNameHandler} value={lastName}/>
        <br />

         <label  htmlFor='emailAdrees'> Email Adress : </label>
        <input type="email" placeholder='pgupta@duck.com' id='emailAdrees' onChange={emailAdreesHandler} value={emailAdrees}/>
        <br />
        
        <label htmlFor="myCountryName">Country</label>
        <br /> 
        <select name="myCountryName" id="myCountryName" onChange={myCountryHandler} value={myCountry}>
          <option value="India">India</option>
          <option value="United States">United States</option>
          <option value="Canada">Canada</option>
          <option value="Mexico">Mexico</option>
        </select>

        <br />

        <label htmlFor="streetAdrees">Street Adress :</label>
        <input type="text" placeholder='1234 Main St' id='streetAdrees' onChange={streetAdreesHandler} value={streetAdrees}/>

        <br />

        <label htmlFor="city">City  :</label>
        <input type="text" placeholder='Asansol' id='city' onChange={cityHandler} value={city}/>


      </form>
    

    </div>
    )
}

export default FormData;