import { use, useState } from "react";

const FormHandeling = () => {
  const [userDeatils, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const validate = () => {
    //checking first userDetails object is populated or not
    if(!userDeatils.name || !userDeatils.email || !userDeatils.password || !userDeatils.confirmPassword){
        alert("Enter the full user details");
        return;
    }
    if(userDeatils.password !== userDeatils.confirmPassword){
        alert("Enter the right password.");
        return;
    }

    // make the api call now to db and send info 
    alert(JSON.stringify(userDeatils));
  }
  return (
    <div className="w-full h-screen  text-center flex items-center justify-center ">
      <form className="  w-[400px] bg-red-500 m-auto px-3 flex justify-center items-center flex-col gap-[20px]  border-2 border-black rounded py-2 shadow-2xl">
        <input
          className="p-2 text-l w-full focus:outline-0 border-b-1"
          type="text"
          placeholder="Username"
          value={userDeatils.name}
          onChange={(e) => {
            setUserDetails({
              ...userDeatils,
              name: e.target.value,
            });
          }}
        />
        <input
          className="p-2 text-l w-full focus:outline-0  border-b-1"
          type="text"
          placeholder="Email"
          value={userDeatils.email}
          onChange={(e) => {
            setUserDetails({
              ...userDeatils,
              email: e.target.value,
            });
          }}
        />
        <input
          className="p-2 text-l w-full focus:outline-0  border-b-1"
          type="password"
          placeholder="Password"
          value={userDeatils.password}
          onChange={(e) => {
            setUserDetails({
              ...userDeatils,
              password: e.target.value,
            });
          }}
        />
        <input
          className="p-2 text-l w-full focus:outline-0  border-b-1"
          type="password"
          placeholder="Confirm Password"
          value={userDeatils.confirmPassword}
          onChange={(e) => {
            setUserDetails({
              ...userDeatils,
              confirmPassword: e.target.value,
            });
          }}
        />
        <input
          type="submit"
          className="cursor-pointer bg-black w-full text-white p-2 rounded-xs text-l"
          placeholder="Login"
          onClick={validate}
        />
      </form>
    </div>
  );
};

export default FormHandeling;
