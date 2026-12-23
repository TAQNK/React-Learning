<!-- Difference between function based component and class based component? -->
    1.use function to create component and use class in other.
    2.function -> stateless and class -> statefull
    3.Function -> dont have lifecycle methods and class -> supports lifecycle methods.
    4. Supports hooks (FBC) and no hooks(CBC).

<!-- Stateless Function -->
-- It will not rememeber the old actions i.e updates are lost.
-- To make it stateful use -> useState()

<!-- Lifecycle Methods --> (When we need better control over components we need lifecycle methods)
-- It defines how the human life birth , then dies.
    -->Phases : Mount - updating - unmoounting
    -- Mount -> While uploading the component to real dom i.e birth use mounting phase to do some actions on component.
    -- Updating -> While updating wan to do some action use updating phase to do.
    -- Unmounting -> When removing the component from the dom and want to take some actions i.e in unmounting phase.

<!-- Lifecycle Methods in Functions -->
    --useEffect hook is used to make functions support lifecycle methods.

<!-- What are hooks? -->
-- js predefined functions.
-- Supported by function based components and not by class based components.

<!-- Types of Hooks? -->
-- Predefined functions 
-- Custom Hooks / functions created by user.

<!-- useState -->
-- Is a react hook which is used to store the data and update data dynamically.
-- One use case is to make the FBC to be statefull.
-- useState returns a array.
-- Array returned have 2 values.
-- 1st value ->  State/value , 2nd value ->update function
-- Takes one argument ->intial value
-- SYNTAX :     
        const [age , setAge]  = useState(18);
-- update function
-- If any state is updated whole component in which state is present that component will be exceuted again.(i.e value will be intialized again as the functions are stateless.)?

<!-- Two packages required for react app to run? -->
-- reactDom package -> maintain the virtual dom.    
-- react package -> maintain the predefined code including hooks.
-- Both are dev dependecy.

<!-- Difference between dev dependency and dependency package? -->
-- For developing stage in SDLC usage of dev dependency will be there.
-- In three stages( developement , testing , and deployement) we require some packages that will be dependecy package.

<!-- Rules of writing hook in react code? -->
1. write imports at top
2. calling hooks at the top level of the functions.
3. hooks are not allowed to be called from the nested functions. (throws error on calling from nested functions)
4. start with "use" and follows camelcase.


<!-- Can we direclty update the value of state?And if not why not? -->
<!-- Internally states how they make sure even when the component is reexceuted that the data will not be lost? -->
<!-- Synthetic event? Difference synthetic between react dom events?-->


<!-- Diffrence between react and js -->
1.  js-> dom events and react -> synthetic events
2. js-> lowercase and react -> camel case.
3. onclick="demo()" in js and in react onClick={demo}


<!-- Ways to Creating the application -->
-- Create the ui first.
-- Then add the states -> the values that you need to maintain that might change.
-- Then functionality is added .

<!-- React packages? -->
1. reactDom -> to maintain the virtual dom.
2. react -> to have predefined functions.

<!-- Is it mandatory to provide the same name in array destructuring? -->
-- No , but in object destructureing it is.

 <!-- Difference between loading , reloading and re-rendering? -->
 -- When application sarts the app is said to be loading.
 -- When aplication is exceuted again -> reloading.
 -- When a file is executed again form starting to end-> re-rendering.

 <!-- How the states are updated by react on a particular componennt? -->
 -- React re-renders the component when a state is updated. To make updates in the UI.


<!-- re - render is like calling the function again and again . -->

<!-- Rules for re-rendering? -->
-- Siblings components are not rendered when one sibling is rendering again.
-- But for parent - child components , when parent gets re-renders the child will also get rendered again.

<!-- What type will be sent over to useState? -->
-- Can be anytype .Even a component can be passed as an argument.

 <!-- FOLLOW THE COUNTER APPLICATION FOR BETTER UNDERSTANDING -->


<!-- In what secenrio we have to use call back functions ? -->
-- when we have to pass arguments when caling 


<!-- Updating the state values directly is it allowed? -->
-- NO , in react it is restricted . Error.


<!-- Data when fetched how it is returned ? -->
-- When fetch() is called data returned is in streams of data. 
-- And then the data returned has to be assembeled we need to make it organised using .json()
-- This takes time thats why it returns a promise.

<!-- How await works? -->
-- It will return the data , only when promise is resolved if not it will not return data.



<!-- use ref -->
-- creating a refrence / of a element in a component which we can change and it will not make the component to re render.
-- it will store only one single element.
-- it can have a intial value passed..
-- it is mutable unlike useState.
-- will return a object having one key -> current (indicating data).


<!-- use effect -->
-- hook -> just a predefined js function which is used to avoid sideeffects.?
-- to add lifecycle behaviour to FBC.
-- will not return anything just have to call it.
-- two args -> useEffect( callback fn , dependency)

-- 4 syntax :

-- 1. useEffect(callback fn)
-- 2. useEffect(callback fn , [])
-- 3. useEffect(callback fn , [value1 , value2 ....])

--> 1. useEffect with no dependecies -> not used as it will run on every re -render
    --  call back  will be excecuted for every re render
--> 2. useEffect with empty []
    --  call back  will be excecuted only one single time
--> 3. useEffect with dependencies
    --  call back  will be excecuted only when any of the selected dependencies are affected / change their state.

--> mounting phase  :
    -- all the functions will execute.
    -- useEffect with empty dependency will get excute here only.
--> updating phase :
    -- after mouting , in updating phase  the dependecies dependent and no dependencies useEffect callback will get excuted  not the empty dependency one.
--> unmounting :


examples: on delete button the database fetch has to be called to make ui changes. Again and again , so using useEffect with no empty dependency.

examples : like a cart on amazon adding items will update the count. But when you buy you update again . (all with useEffect with empty dependency)


**useEffect**
React's useEffect hook lets you synchronize a component with an external system (such as network APIs, browser DOM, timers, or third-party libraries) after rendering.

1. Fetching Data on Initial Load
Syntax: Empty dependency array [] (runs once when the component mounts).
• Real-World Example: Loading a user's profile details, a product catalog, or an initial news feed as soon as a page opens.

2. Live Search / Filtering Based on User Input
Syntax: Populated dependency array [searchQuery] (runs on mount, and every time searchQuery changes).
Real-World Example: An e-commerce search bar or autocomplete dropdown that queries a backend API whenever the user types a new character.

3. Event Listeners & Window Resizing
Syntax: Empty dependency array [] + Cleanup Function return () => ... (sets up once on mount, cleans up when the component unmounts).
• Real-World Example: Closing a modal or dropdown menu when the user presses the Escape key, or tracking browser window width to switch between mobile and desktop layouts.

4. Syncing with Browser Storage or Document Title
Syntax: Populated dependency array [cartItems] or [unreadCount].
• Real-World Example: Saving a shopping cart to localStorage so items aren't lost on page refresh, or updating the browser tab's title (e.g., (3) New Messages) like WhatsApp Web or Gmail.



Quick Syntax Summary


Syntax	When it runs	Common Use Case
useEffect(() => { ... }, [])	Only once on initial mount	Initial API data fetch **empty dependency**
useEffect(() => { ... }, [a, b])	On mount + whenever a or b changes	Search filters, syncing localStorage **with dependencies**
useEffect(() => { return () => ... }, [])	Setup on mount; cleanup on unmount	Window event listeners, analytics 
useEffect(() => { ... })	After every render	Render debugging (**No dependency**)+

**useEffect(() => { return () => ... }, [])**
Mounting setup and unmounting cleanup is a useEffect pattern with an empty dependency array ([]) and a returned function. It runs your setup code once when a component first appears on screen (mounts), and runs the returned cleanup code once when the component disappears from the screen (unmounts).

-- Clean up's -> When in cases multiple copies/requests are created we need someone to delete the multiple copies / tasks are created . As we expectt only one output. So cleanup functions are there.
-- In the background the callback/micro tasks queues and macro task queue starts to fill up and someone has to deletet the old calls in queue.
-- like you request multiple OTPS , or you click a pay option will it make request for each payment -> yes it does but we need to remove the old payment requests to be made.

**How useEffect executes in cases for cleanups?** (prerequist : how event loop works?)
We need to return a cleanup function from the useEffect.
That function returned will be called if useEffects run again it will clear the old intervals / events.

**when to use cleanup?**
When using setTimeout, setInterval, API calls.
**setInterval or setTimeout -> clearInterval()**
**addEventListener -> removeEventListener**
**Apis -> abortController (in AXIOS)**