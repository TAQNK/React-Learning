
const Child = (props) => {
  return (
    <div>
        <h1>Name : {props.name}</h1>
        <h2>Role : {props.role ? props.role :"NAN" }</h2>
    </div>
  )
}

export default Child