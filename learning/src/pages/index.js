// import FavoriteColor from "@/components/usestate";
import ParentComponent from "@/components/parent";
import React from "react";


const index = () => {
  return (
    <div>
      <main>

       <ParentComponent/>
        {/* <Myform /> */}
        {/* <FavoriteColor/> */}
      </main>
    </div>
  );
};

export default index;
// //custom hooks
//  export const useNewContext = () =>{
//   const context = useContext()
//   return context
// }
// import { useState,useEffect } from "react";

// import useNew from "@/components/useFetch";

// const Home = () => {
//   const [data]= useNew("http://localhost:3001/users")
//   // useEffect(() => {
//   //   fetch("http://localhost:3001/users")
//   //   .then((res) => res.json())
//   //   .then((data) => setData(data));
//   // },[]);

//   return(
//     <>
//     {data &&
//     data.map((users) => {
//       return <p key={users.id}>{users.email}</p>;    })}
//     </>
//   );
// };
// export default Home;
