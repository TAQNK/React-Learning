<!-- Alternate for fetch() -->

<!-- Steps to follow : -->
-- import axios from axios 
-- const {data} =await axios.get(url)

<!-- In comparision to fetch -->
-- async function geTdata(){
-- const response =await fetch(url);
-- const data = await response.json();
-- return data;
}
<!-- Command -->
-- npm i axios


<!-- When inside the coponent when fecthing data what happens? -->
-- The component will be rendered again when yoou update the state . And when coponent is rendered again , we get the data again leading to infinite loop.
-- To stop this side effect . 
-- We will be using useEffect , or can use a button to resolve this .
-- But without button , useEffect will be used.