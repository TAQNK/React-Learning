import Child from "./Child"


const Parent = (props) => {
const records = [{name : "tanishq" , role:"dev"} , {name : "charul" , role :"sr.Mgr"} , {name : "harikit" , role:"jr.dev"} , {name :"hunaman" , role: ""}];
  return (
        <div>
            {
                records.map((ele)=>{
                    return <Child name={ele.name} role={ele.role}/>
                })
            }
        </div>
  )
}

export default Parent