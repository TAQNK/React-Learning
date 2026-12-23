const Map = ()=> {
    let arr = ["sheela" , "leela" , "malla" , "sundari"];
    return (
        <div>
            {
                arr.map((ele) => {
                    return <h1>{ele}</h1>;
                })
            }
        </div>
    );
}
export default Map;