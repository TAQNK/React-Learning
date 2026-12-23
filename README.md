--> React is a lib. (Pre defined code)

A lib can be added in 2 ways : cdn and locally

-->cdn are now older and react 19.3 dont provide cdn links.

Things possible with js is possible with react as well.

And react dont interact / make changes to real dom it has a reactDom and it will interact with the real dom.



--> real time react syntax is not used like this using cdns facebook devloped JSX syntax.
--> About jsx 




Token ? 

And jsx text is not understandable by the browser so we need a compiler -> babble compiler

and make the script type = "text/bable"

Responsibilties of babble ?  
And what are webpacks ? And their usage.

-----------------------------------------
Devloping multiple elements can be time consuming and render only works in redering one element . 
So wrapping is required . 



that is why scaflding of react js is required -> having all react dependencies .


npx create-react-app my-app -> scafold for react

npx -> node manager (and it features?)
create-react-app - > cmd (creating react web application) 
my-app -> name of project



-> start cmd = npm start 

<!-- 1 dec 2026 -->


webpage -> website -> web app -> mpa | spa 

webpage -> just the html , css ,js 
website -> having mutiple pages but no crud operations just the content
web app -> user can perform crud operations -> db interaction .

--> mpa vs spa 
    mpa -> multiple html pages. | page reloaded for new info to get loaded. -> makes it slower 
    spa -> single html pages. | page reloading is not required to load data. -> makes it faster
-->Why react js? To create spa . 

-->Why react dev used js as a scripting lang ?


-->What is scripting language ? Languages that dont need a interpreter on browser to run.

-->Why react lib ? Declarative language  but js is imperative language.
    To make react declarative we need predfined codes(logic) .(library)

    using import/export to use the perdefined modules/collection of reusable code.

    collection of modules -> package -> collection of packages -> lib -> collection of libs -> framework

--> Angular vs react ? 
    Angular is framework and react is library.
    Angular is heavy to learn and load .
    React is lightweight to learn and load.

--> React vs js (limitations of js)
    React -> usage built spa | behaviour is loading the declarative lang | cba (component based arch)

    CBA ->

    Component -> systamatic deisgn followed by react to built parts of webpage.| Devlope one time and can be used multiples times.
                i.e resuable built in block.
    In react one file is one component.


Overview :  Reactjs -> js lib ->built spa -> using cba
            <!-- What is lib | spa | cba ? -->

<!-- ----------------------------------------------------------------------------------------------------- -->
-->Component - 

    Ways to create components ? 1. class based comp(lengthy syntax) 2. functions based comp (easy syntax)


Topics to revise -> map , filter , how to call demoFunction , function with return keyword(how to catch the returned data)
 , array destructuring object destructuring , rest and spread , getElementById , document.createElement , how dom works? ,





<!-- Dec 2 -->
-->Excecution of html in broswer?
    html -> dom ->  browser
    (js and python)-> dom 

--> Execution of react js on a browser?
    Make changes to the old one and compare with new one .And then update the original after comparisio of changes.

    Deffing algo and react fiber algo. for searchng the nodes 
--> about vrtual dom and how it is created and who is responsible to maintain it?




--> Creating react applications:
    npm create vite@latest
    project-name : (cant be react / react-dom)
    framework : react
    linter : eslint




<!-- Dec 3 -->

<!-- Installation and running react application. -->
    npm run dev
    <!--folder structure  -->

    node-modules - > predefined codes
    public - > viewed by anyone 
    src - > actual react code
    .gitignore - > for deployement and what to ignore (like the node modules)
    -es lint - > for defining how to lint and build (what rules to follow while bulding)
    index.html - > spa (single page application having one html page)
    package.json - >  heart of react | google maps (it help in maintiainig the node modules)

    <!-- deleted src  -->

    create main.jsx ,App.jsx  and assets folder for images and required media 

    Now in main.jsx 

    Code - 
    ---------------------------------------------------------------
    In main.jsx
    import { createRoot } from "react-dom/client";

    import App from "./App";

    createRoot(document.getElementById("root")).render(<App/>);
    -----------------------------------------------------------------
    In app.jsx

    import { createRoot } from "react-dom/client";

    import App from "./App";

    createRoot(document.getElementById("root")).render(<App/>);
    -----------------------------------------------------------------
    <!-- Html and xml -->
    Devloped by tim beerner lee in 1991 and xml in 1999.
    Html is strict and thats why xml was devloped to have cutom tags .
    And because of XML jsx was devloped as it help in building the custom tags + html tags + writing js direclty with html.

    <!-- React history -->

    Devloped by Meta (facebook) - 2011  and in 2013 they make is public.
    Devloper name : Jordane Walks
    Google - Angularjs(framework) | Facebook  - React(lib)
    Both make spa.
    And after they devloped Angular 2.0 (built on typescript).
    And after devlopers built Vue.js 
    All for spa.

    Note : Company backing the strong companies make companies write thier code in thier language.
    So always make sure the language backed by the strong company while learning a new language.

    <!-- React features  -->
    1.CBA
    2.Virtual dom
    3.JSX (devloped by facebook)
    4.declarative language
    5.one way data binding  (use of props)-> passing the data from parent component to child component one flow
    6. reconcilation process -> where the new  virtual dom is created every time and is compared with old virtual  dom and make changes .
    
<!-- Note : Creating component(file): File name should be starting with capital case. -->
<!-- Dec 4 -->

    -reconcilation process -> where the new virtual dom is created every time and is compared with real dom and make changes .
         Done by two algo -> diffing algo and now react fiber algo .
    <!-- CreateRoot -->
    - will be creating the root element in virtual dom using the passed element.
    - helps in maintain the connection between real dom and virtual dom .

    <!-- render() -->
    - it provides the data to root element.

    <!-- how react render a component? -->

    1. the data is sent from the component(App.jsx)
    2. then data returned to main.jsx then the data will be provided to virtual dom as react interact with it.
    3. main.jsx is transfering the data to realdom  form virtual dom through createRoot (by reactDom package - helping in mantaining the virtual dom updation and creation of virtual dom).
    4. and createRoot takes a real dom element and using render loads the content to the selected element.
    5. before loading the data browser dont allow multiple files .(solution - module bundler).

    <!-- Working In simpler words -->
    Data from app.jsx send to main.jsx and creatRoot make sure to pass the data to the index.html selected element.
    And in behind a virtual dom is maintained where changes are made first then some changes provided will be updated on realDom.

    Main players - createRoot which make the connection possible and also loads the react data on the selected dom element using render().
    And createRoot and diffing algo and react fiber and all other programs are there in react_dom package .
    That package is soley resonsible for the react data to be loaded / rendered on real dom.


    <!-- How npm run dev works? -->
    first main.jsx -> imports -> app.jsx -> returned data -> rendered to main.jsx -> real dom -> browser

    <!-- Which template language react uses ? jsx(javascript and xml) -->
    Writing js + html and own custom tags.

    <!-- html vs jsx -->  jsx done .
    1. Self closing tags noatation.
        html -> <img> <br> <hr>
        jsx -> <img/> <br/> <hr/>

    2. Naming collisions for class and for .
        html -> class attribute
        jsx -> className 
    
        html -> for
        jsx -> htmlFor
    
    3. For same level elements always pass them in a parent container first .
        <h1></h1>
        <h2></h2>
        Directly in browser works even without html tags.

        But in jsx it is mandotry to wrap the tags in a parent container.
        <div>
        <h1></h1>
        <h2></h2>
        </div>

    4. use camelcase for attributes when defining in jsx .
        onclick -> onClick
    
    5. for writing js in html use ->{  js code } (known as jsx expression)


<!-- Note to write multiple lines of statement in return(as return only return one line) so to convert it to one line use parenthises(). High priority(BODMAS) -->

<!-- What is <App></App> (html tag syntax) syntax and how react allow it ? -->
<!-- What is createRoot? and how cba work? -->
<!-- what is react ? -->
<!-- What is cba? -->
<!-- What is component? -->
<!-- What is class based componetn?And function based compoent?Which one is prefreed more and why? Syntax -->
<!-- React history? and why was it created?features?advantages over other languages? -->
<!-- Working of createRoot and render()? -->
<!-- How the data is loaded to browser form react ? -->
<!-- How reconcilation process works and why is it used ? -->
<!-- How updates are excecuted in react? Why it dont reloades the page ? -->
<!-- Why use () when returing ? -->

<!-- Some extra definitions -->
-- CreateRoot - createRoot lets you create a root to display React components inside a browser DOM node.
-- root - is a element in the dom having id - root inside which the whole spa will be created using cba.
-- render() - 



<!-- Dec 5 -->
<!-- How to call a component in react? -->

    2 ways :
    a) Self closing tags <NavBar/> (Recommended)
    b) Paired Tags <NavBar></NavBar>

<!-- Benefits of cba? -->
    1.Easy to maintain.
    2.Modular structure.
    3.Debugging and changes to make is easy.
More add them here ->

- some rules to follow : Make sure to add folder name with lower cases .

<!-- Why component name start with capital letter -->
    -html disAdvantage : html tag starting with lower case as a html tag.
<!-- why app.jsx? -->
    - to maintain and order all the compoenents.
<!-- why components folder? -->
    - components to stored.


<!-- Dec 7 -->

<!-- Comments in html , css , js and jsx ? -->
    html -> <!-- -->
    css -> /* */
    js -> // or /* */
    react -> {/* */}

<!-- What variable can be passed in jsx? -->
- bollean , object and null and undefined will not print
- Only string is rendered by jsx .
- arrays are converted to string (using .join()).


<!-- JSX expression rules : -->
1. It used for accessing variables and to execute js expression.(which result)
2. Inside jsx expression it is not possible to declare a variable inside jsx expression.
3. We can use if , else if ,  switch , for  , while , for of , for in ,inside the jsx expression.

<!--Why uni-directional flow ?  -->
- debugging is easy.


<!-- Conditional rendering ?  -->

<!-- Nav bar padding 10px -->
<!-- Main Section 600px-->
<!-- About section 200px -->



<!-- Dec 8 -->

Project structure :
react-concepts
react-practice

<!-- Code snippets -->

in App.jsx
return 
(
    <div>
        Tansihq
    </div>
)

-- this will be rendered why? because when reading it will only look on the right just beside return .

correct code:

return (
    <div>
        Tanishq
    </div>
)

<!-- Why import statements at the top of page? -->
-- because code is depended on the imported dependencies.
-- as js executes line by line .(synchronous)

<!-- For error Handleing? -->
1. open console
2. open the line where error is .
3. Then debug using dev tools.



<!-- CONCEPTS -->
1.jsx
2.jsx expression
3.conditional rendering
4.props
5.hooks
6.error handeling