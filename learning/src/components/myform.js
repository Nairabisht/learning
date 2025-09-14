import React, { useState } from "react";

const Myform = () => {
  const [data, setData] = useState({
    username: "",
    lastname: "",
    course: "",
  });

  const [file, setFile] = useState(null);
  const [responseMessage, setResponseMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    console.log(e, 'File')
    setFile(e.target.files[0]); // Store the selected file
  };
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    //Extract file metadata
    const fileMetadata = file
    ? {
     name:file.name,
     type:file.type,
     size:file.size
    }:null;
    const payload ={
        ...data,
        file:fileMetadata,
    };
    try {
      const response = await fetch ("http://localhost:3001/users",{
        method :"Post",
        headers:{"Content-Type":"application/json",},
        body:JSON.stringify(payload),
      });
      if(response.ok){
        setResponseMessage("Form Submmited!!!");
      }
      else{
        setResponseMessage("Failed To Load");
      }
      }catch(error)    {
       setResponseMessage("An error Occued,Check again");
      }                  

  };
 

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const formData = new FormData();
  //     formData.append("username", data.username);
  //     formData.append("lastname", data.lastname);
  //     formData.append("course", data.course);
  //     if (file) {
  //       formData.append("file", file); // Append the file
  //     }

  //     const response = await fetch("http://localhost:3001/users", {
  //       method: "POST",
  //       body: formData, // Send FormData object
  //     });

  //     if (response.ok) {
  //       setResponseMessage("Form submitted successfully!");
  //       setData({ username: "", lastname: "", course: "" });
  //       setFile(); // Reset file input
  //     } else {
  //       setResponseMessage("Failed to submit the form. Please try again.");
  //     }
  //   } catch (error) {
  //     setResponseMessage("An error occurred. Please check your connection.");
  //   }
  // };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Enter Your Name:
          <input
            type="text"
            name="username"
            autoComplete="off"
            value={data.username}
            onChange={handleChange}
            style={{ width: "20%", padding: "8px", backgroundColor: "white", color: "black" }}
          />
        </label>
        <br />
        <label>
          Enter Your Last Name:
          <input
            type="text"
            name="lastname"
            autoComplete="off"
            value={data.lastname}
            onChange={handleChange}
            style={{ width: "20%", padding: "8px", backgroundColor: "white", color: "black" }}
          />
        </label>
        <br />
        <label>
          Enter Your Course Name:
          <input
            type="text"
            name="course"
            autoComplete="off"
            value={data.course}
            onChange={handleChange}
            style={{ width: "20%", padding: "8px", backgroundColor: "white", color: "black" }}
          />
        </label>
        <br />
        <label>
          Upload File:
          <input
            type="file"
            onChange={handleFileChange}
            style={{ margin: "10px 0" }}
          />
        </label>
        <br />
        <button type="submit" value="Submit" />
      </form>
      {responseMessage && <p>{responseMessage}</p>}
    </div>
  );
};

export default Myform;


// -------------------------------------------------------------------------------------------------



// import React from "react";
// import { useState } from "react";
// import Todos from "./todos";

// const Myform = () => {
//   // const [mycar, setMyCar] = useState("Volvo");
//   // const [textarea, setTextarea] = useState("this is the textarea");

//   const [data, setData] = useState({
//     username: "",
//     lastname: "",
//     course: "",
//   });
//   // const [count, setCount] = useState(0);
//   // const [todos, setTodos] = useState([]);

//   // const increment = () => {
//   //   setCount((c) => c + 1);
//   // };
//   // const addTodo = () => {
//   //   setTodos((t) => [...t, "New Todo"]);
//   // };

//   // const handleChange = (e) => {
//   //   setMyCar(e.target.value);
//   //   setTextarea(e.target.value);
//   //   const { name, value } = e.target;
//   //   setData((Values) => ({
//   //     ...Values,
//   //     [name]: value,
//   //   }));
//   // };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // alert(data);
//     console.log(data);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//           {/* <Todos todos={todos} addTodo={addTodo} />
//       <hr />
//       <div>
//         Count: {count}
//         <button onClick={increment}>+</button>
//       </div>
//       <select
//         value={mycar}
//         autocomplete="off"
//         onChange={handleChange}
//         style={{ width: "20%", padding: "8px", backgroundColor: "black" }}
//       >
//         <option value={"Ford"}>Ford</option>
//         <option></option>
//         <option value={"Volvo"}>Volvo</option>
//         <option value={"Fiat"}>Fiat</option>
//       </select>
//       <br />
//       <textarea
//         value={textarea}
//         onChange={handleChange}
//         autocomplete="off"
//         style={{
//           width: "50%",
//           padding: "8px",
//           backgroundColor: "white",
//           color: "black",
//         }}
//       />
//       <br /> */}
//       <label>
//         {" "}
//         Enter Your Name :
//         <input
//           type="text"
//           name="username"
//           autocomplete="newtext"
//           value={data?.username}
//           style={{ width: "20%", padding: "8px", backgroundColor: "black" }}
//           // onChange={handleChange}
//         />
//       </label>
//       <br />
//       <label>
//         {" "}
//         Enter Your Last Name :
//         <input
//           type="text"
//           name="lastname"
//             autocomplete="newtext"
//           value={data?.lastname}
//           style={{ width: "20%", padding: "8px", backgroundColor: "black" }}
//           // onChange={handleChange}
//         />
//       </label>
//       <br />

//       <label>
//         {" "}
//         Enter Your Couse Name :
//         <input
//           type="text"
//           name="course"
//             autocomplete="newtext"
//           value={data?.course}
//           style={{ width: "20%", padding: "8px", backgroundColor: "black" }}
//           // onChange={handleChange}
//         />
//       </label>
//       <input type="submit" />
//     </form>
//   );
// };

// export default Myform;



// -------------------------------------------------------------------------------------------------



