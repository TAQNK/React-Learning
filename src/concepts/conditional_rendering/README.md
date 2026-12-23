<!-- ---------------------- -->
<!-- Conditional Rendering -->
<!-- --------------------- -->

-- It is a process in reactjs which based on some condition component will be loaded/rendered.


-- Based on some action components will be loaded.
<!-- Task -->

1.  condition -> if happy -> smile and sad -> sadFace
-- we only play with one heading tag


<!-- --------------------------------- -->
<!-- Ternary Conditional Rendering -->
<!-- --------------------------------- -->

<!-- Ways to perform conditonal rendering? -->
1. if
2. if-else
3. if-else if -ladder
4. nested if
5. switch case
6. ternary

<!-- Using ternary operator -->

<!-- Why we use only ternary operator for conditional rendering? -->
-- because all other condition results in length duplicated code.

<!-- What is recommeded? -->
-- ternary is recommended.

<!-- Task -->
2. but for nested tags to be checked 
if happy -> Hello, I am tanishq 
            I am happy
else -> Hello, I am tanishq
            i am sad
-- for this using if -else results a code that is having duplications.

-- Solution is to use ternary operator.

<!-- Proforming multiple condition? -->

Syntax :
(condition) ? trueValue : (2nd condition) ? trueValue : falseValue ;

But the problem with this is when entering one condition (i.e only if) it will not work if else block is not given.


Solution -
<!-- Using && operator -->

(condition) && executableCode

--> if condition is true only then execute the code.