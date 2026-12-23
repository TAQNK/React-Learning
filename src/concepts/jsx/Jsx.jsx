const Jsx = () => {
  const name = "sundari";
  const age = 22;
  const job = true;
  const boyfriend = undefined;
  const kids = null;
  const address = ["432", "delhi"];
  const keyDep = { name: "tanishq", roll: 121 };

  return (
    <div>
      {
        <div>
          {/* what data types are allowed ? */}
          <h1>{name}</h1>
          <h1>{age}</h1>
          {/* <h1>{job}</h1> */}
          {/* <h1>{boyfriend}</h1> */}
          {/* <h1>{kids}</h1> */}
          <h1>{address}</h1>
          {/* <h1>{keyDep}</h1> */}
        </div>
      }

   
    </div>
  );
};

export default Jsx;
