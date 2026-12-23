

const LogicalAnd_Conditional_Rendering = () => {
    let marks = 100;
  return (
    <div>
        <h1>
            marks is {marks}  {(marks > 80) && "grade passed"}.
        </h1>
    </div>
  )
}

export default LogicalAnd_Conditional_Rendering