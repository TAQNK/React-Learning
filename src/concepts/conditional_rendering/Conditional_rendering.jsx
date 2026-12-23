const Conditional_Rendering = () => {
  const happy = false;
  if (happy) {
    return (<div>
        <h1>Hey Im, tanishq</h1>
        <h1>I am 😁😁😁</h1>
        </div>);
  } else {
    return (<div>
        <h1>Hey Im, tanishq</h1>
        <h1>I am 😔😔😔</h1>
        </div>);
  }
  return <div>{/* Conditional Rendering */}</div>;
};

export default Conditional_Rendering;
