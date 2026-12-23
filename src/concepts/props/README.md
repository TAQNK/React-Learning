<!-- In js function calling using a function call and padding args to function -->

function jsFun(a){
    //a is accessible only in this block
}

jsFun(10);
// a -> 10


<!-- In react -->
In main.jsx
<App name = "tanishq"/>
// this name attribute passed will be translated as a key and value 
// and will be passed as an object from one component to another compoent.
// and react is responsible for 
In App.jsx
function App(props){
    // props.name -> "tanishq" in this block.
}

<!-- Who is responsible for translation of attrubutes to objects(Props) -->
-- React .

<!-- Props -->
-- Sending data from one component to another component.
-- Props store data as object.

<!-- Why props? -->
-- Component resusability.
-- And helps in developing dyanamic compopents.(that are props dependent) 

<!-- Prop key -->
-- The attriutes created are the prop keys in calling the child component.

<!-- Prop name i.e keyname should always match when calling child components. -->

<!-- Props are immutable or mutable? -->
-- Immutable we can't change.

<!-- Why is it immutable? -->
-- Because react makes freeze the objects after creating it .
-- Using Object.freeze()


