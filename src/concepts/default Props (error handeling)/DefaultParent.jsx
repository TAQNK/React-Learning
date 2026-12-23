import DefaultChild from "./DefaultChild"

const DefaultParent = () => {
  const fn = () =>{

  }
  return (
    <div>
        <DefaultChild data = "tansihq"/>
        <DefaultChild data ={[1,2,3]}/>
        <DefaultChild />

    </div>
  )
}

export default DefaultParent