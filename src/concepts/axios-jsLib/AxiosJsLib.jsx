import "axios" from
const AxiosJsLib = () => {
    const fetchData = () => {
    const response = await fetch("https://randomuser.me/api/?results=5");
        const {data} =await  axios.get("");
    }
  return (
    <div>Axios</div>
  )
}

export default AxiosJsLib