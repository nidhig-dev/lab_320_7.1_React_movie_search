import { useState,useEffect } from "react";

export default function Form({movieSearch}) {
  const[formData,setFormData]=useState({searchTerm:""});

  function handleChange(e){
    setFormData({...formData,[e.target.name]:e.target.value});
    movieSearch(formData.searchTerm)
  }
  function handleSubmit(e){
    e.preventDefault();
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input className="searchBox" type="text"
               name="searchTerm" 
               value={formData.searchTerm}
               onChange={handleChange}/>
        <input className="searchButton"type="submit"
               value="submit"/> 
      </form>      
    </div>
  )
}
