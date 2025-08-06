import React,{useState} from "react";

export default function TextForm(props) {
  const handleUpClick=()=>
  {
    // console.log("UpperCase was clicked"+text)
    let newText=text.toUpperCase();
    setText(newText);
  }
  const handleLoClick=()=>
  {
    // console.log("UpperCase was clicked"+text)
    let newText=text.toLowerCase();
    setText(newText);
  }
  const handleOnChange=(event)=>
    {
      // console.log("On Change")
      setText(event.target.value)
    }

  const[text, setText]=useState('');  // State raatta mar lo
  // text="new text"; //wrong way to change the state
  // setText("new text"); //correct way
  return (
    <>
    <div className="container">
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          onChange={handleOnChange}
          value={text}
          id="mybox"
          rows="6"
        ></textarea>
      </div>
      <button className="btn btn-dark mx-1" onClick={handleUpClick}>Convert to upper case</button>
      <button className="btn btn-dark mx-5" onClick={handleLoClick}>Convert to lower case</button>
    </div>
    <div className="container my-5">
    <h2> Your text Summary is</h2>

    <p className="my-3"> Your text has <b>{text.split(" ").length}</b> words and <b>{text.length} </b>characters.</p>    
    
    <p className="my-3"><b>{0.08*text.split(" ").length}</b> Minutes to read.</p>     
    <h2> Preview of Text</h2>
    {text}
    </div>



    </>

  );
}
