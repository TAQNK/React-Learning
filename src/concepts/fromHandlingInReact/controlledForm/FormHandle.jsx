import { useState } from "react";
const FormHandle = () => {
    const [username , SetUsername] = useState("");

    const formHandle = (e) => {
        e.preventDefault();
        console.log(username);
        SetUsername("");
        
    }
    const formInput = (e) => {
        const userNameFetched = e.target.value ;
        SetUsername(userNameFetched);
    }

  return (
    <div className="h-screen w-full items-center flex justify-center "> 
        {/* action no need as we are not using a server and method as well  */}
        <form onSubmit={formHandle} className="flex flex-col justify-between items-center h-[300px] w-[300px] bg-red-500 py-5 px-1.5 border-2 shadow-2xl" >
            <div className="text-2xl">Register</div>
            <input className="p-2.5 focus:outline-none w-full"  type="text" placeholder="username" onChange={formInput} value={username}></input>
            <input className="p-2.5 focus:outline-none w-full"  type="text" placeholder="username" onChange={formInput} value={username}></input>
            <input className="bg-black w-full text-white p-1.5" type="submit" value="Submit"></input>
            
        </form>
    </div>
  )
}

export default FormHandle