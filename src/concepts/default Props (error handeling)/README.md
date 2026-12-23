<!-- Default props -->
-- In those cases where data will not be passed from the parent .
-- The data will be undefined and applying any methods will result in error.
-- So , to create a default mechanism for handeling errors use default props.
-- In child use deafault props .

<!-- How to perform default props? -->
-- Create a object destructure to pass default values to the keynames of props object.

<!-- If not data not there what happens? -->
-- The object sent is empty and and accessing the keys on props(empty object) will be undefined.

<!-- What happens when the parent  -->

<!-- Most Important -->
<!-- When does default props will be applied on var?-->
-- Only when data present is undefined value. And any other except from undefined default values will not be applied.

<!-- Why default props? -->
-- If the parent is not sending the info to the child then only to prevent unexpected results use default props.

<!-- Task: -->
{
    username : "abc",
    age: 22,
    email : "tansiqh@gmail.com",
    avatar : "imgurl"
}

--send this object to child i.e is the card and change the details based on object keys.
--if data is not present give default data.
-- make changes to card