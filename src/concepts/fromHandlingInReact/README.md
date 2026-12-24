**From Handling**
From Handling is done in two ways  :

1. Controlled form handeling (what is controlled and uncontrolled?) (recommended)
    - React DOM (virtual dom)
    - useState() hook
    - any keystroke -> re-render
    - on-time validation
2. Unctrolled form handeling
    - Real DOM
    - useRef() hook
    - any keystroke -> no re-render
    - no on-time validation

**When to controlled and uncontrolled?**
- After submit if u have to validate the data. (useRef). Only after submission the data is fetched from the real dom and then validated .
-Before submit if you want to validate use 

**How to make a input controlled?**

1. Declare a state
2. Bind the state with value prop.
3. Attach onChange event handle function.

**How form works?**
When u submit a form, default behaviour of form is to send a api call/connect to server based on the form method either through url(get) or by req.body(post) or by dialogBox(dialog) and after making the server call it reloads itself.
-- Explain the implementation for each of these behaioures.

**From attributes ?**
1. action
2. method 
3. autoComplete
more are there explore

**Slign difference between useState and useRef ?**
Using useState a state can have n no of input elements using objects but for n no of input elements we need to have n no of useRefs .

**Http Methods are not same as action form attribute?**
Form methods :
1.get  (send data to server through URL , default)
2.post (send data to server through req.body)
3.dialog (when u have a pop up box of age restriction those form are dialog)

**What is recommended?**
Validation before making the server connection or call we use controlled forms.

**why page reloads? What are methods in form?Attributes of form tag? And onSubmit , onChange , onClick differences?**

- action defines the where the user info will be sent.
- method defines the request type like which protocol(rule) to follow when sending the info of user to server.

**Which to use controlled and uncontrolled?**
Both can be used. Based on the requirement when u want to validation before submission or connecting to server use controlled forms. And unCntrolled forms when u want to validate user info after the submission of form. 

**Why we need to use e.preventDefault() in form handleing?**
When trying to submit the form the form make an call to server based on the action defined server will be connected and data will be send based on the form method and while all this happens(connecting to server ) the page reloads and to stop that reload in spa (single page app) we use e.preventDefault().


**What thnigs to keep in mind when workng with controlled form?**
- onSubmit
- onChange
- preventDefault
- handleForm()
- handleInput()
 
 **What things to keep in mind when working with uncntrolled form?**
-
-
-


**Form creation and validation?**


**Controlled Form creation? Data flow**
1. The 


**Why are we passing the state inside the value attribute of input fields?**
To make the input field reseted after capturing the value. else we cant do that.

**What are different events?How we can handle?**