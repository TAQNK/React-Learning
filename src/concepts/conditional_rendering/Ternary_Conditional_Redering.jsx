const Ternary_Conditional_Redering = () => {
    const happy = true;

    const marks =99;
  return (
   <div>
    <h1>Hey!, I am tanishq</h1>
    {
        happy === true ? <h1>I am happy 😁😁😁</h1> : <h1>I am sad😔😔😔</h1>
    }
    <h1>Marks :{marks} , Grade is {marks > 80? "A": marks >50 ? "B":"C"}.</h1>
   </div>
  )
}

export default Ternary_Conditional_Redering