const Jsx_expression = () => {
  let a = 19;
  let b = 20;
  return (
    <div>
      {/* what are the rules of jsx expression? */}

      {/* 1.allowed to have variables used  */}
      <h1>{a + b}</h1>

      {/* 2.declaration is not allowed*/}
      {/* <div>{const a = 19 ;}</div> */}

      {/* 3.these below are not allowed as they use {} -> rendered as jsx expression instead of loops or conditions. */}
      {/* <div>for(a = 10 ; a< 20 ; a++) a</div> */}
    </div>
  );
};

export default Jsx_expression;
