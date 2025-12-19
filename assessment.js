1️⃣ Write the syntax of useState to create a state variable count with initial value 0.
--- const [count, setCount] = useState(0);

2️⃣ Write the syntax of **`useEffect`** that runs **only once** when the component loads.
--- 
useEffect(() => {
  // code
}, []);


3️⃣ Write the syntax of **`useEffect`** that runs whenever the state variable `count` changes.
--- 
useEffect(() => {
  // code
}, [count]);


4️⃣ Write the syntax to **update state using previous value** of `count`.
--- setCount(prevCount => prevCount + 1);


5️⃣ Write the syntax to **import `useState` and `useEffect`** from React.
--- import { useState, useEffect } from "react";

6️⃣ Write the **functional component syntax** that works like `componentDidMount`.
--- 
useEffect(() => {
    // code
  }, []);

7️⃣ Write the **cleanup syntax** in `useEffect` (similar to `componentWillUnmount`).
--- 

8️⃣ Write a **basic functional component** named `Home` that displays `Welcome to React`.
--- 
const Home = () => {
  return (
    <div>Welcome to React</div>
  )
}

export default Home


9️⃣ Write the syntax to **export a functional component as default**.
---  export default Home;
 
🔟 Write the syntax to **return JSX** from a functional component.
--- 
  return (
    <div>

    </div>
  );

1️⃣1️⃣ Write the syntax to **render a JavaScript variable `name` inside JSX**.
--- <h1>{name}</h1>

1️⃣2️⃣ Write the syntax to **apply a CSS class `container` in JSX**.
--- <div className="container"></div>

1️⃣3️⃣ Write the syntax to **render multiple elements using Fragment**.
-- 
<>
  <h1>Title</h1>
  <h2>Description</h2>
</>

1️⃣4️⃣ Write the syntax to **wrap an app with `BrowserRouter`**.
--- 
<BrowserRouter>
  <App />
</BrowserRouter>


1️⃣5️⃣ Write the syntax to **define routes using `Routes` and `Route`** for:

- `/` → Home component
- `/about` → About component
---

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>


1️⃣6️⃣ Write the syntax to **create a dynamic route** for student id (`/student/:id`).
---
<Route path="/student/:id" element={<Student />} />


1️⃣7️⃣ Write the syntax to **navigate using `Link`** to `/dashboard`.
---
<NavLink to="/dashboard">Dashboard</NavLink>

1️⃣8️⃣ Write the syntax to **get URL parameter `id` using `useParams`**.
---

1️⃣9️⃣ Write the syntax to **conditionally render `Dashboard` component** when `isLoggedIn` is true.

---

2️⃣0️⃣ Write the syntax of a **404 Page Not Found route**.
--- 
<Route path="*" element={<NotFound />} />

MCQ

1️⃣const [count, setCount] = React.useState(5);
console.log(count);
-> 5

2️⃣
const [num, setNum] = React.useState(10);
setNum(num + 5);
console.log(num);

-> 15
3️⃣

const [count, setCount] = React.useState(0);
setCount(count + 1);
setCount(count + 1);
console.log(count);

-> 2

4️⃣

const [count, setCount] = React.useState(0);
setCount(prev => prev + 1);
setCount(prev => prev + 1);
console.log(count);

-> 0
5️⃣

const [isOn, setIsOn] = React.useState(false);
setIsOn(!isOn);
console.log(isOn);

-> true

6️⃣

React.useEffect(() => {
  console.log("Hello React");
}, []);

Hello React

7️⃣

React.useEffect(() => {
  console.log("Learning Hooks");
});

-> Learning Hooks

8️⃣

const [value, setValue] = React.useState(1);

React.useEffect(() => {
  console.log(value);
}, [value]);

setValue(5);

-> 1, 5

9️⃣

const [arr, setArr] = React.useState([1, 2, 3, 4]);
console.log(arr.length);

-> 4

🔟

const numbers = [1, 2, 3];
numbers.map(n => <p>{n * 2}</p>);

-> 2,4,6

1️⃣1️⃣

const isLoggedIn = true;
return <h1>{isLoggedIn && "Welcome User"}</h1>;

-> Welcome User

1️⃣2️⃣

const age = 16;
return <h1>{age >= 18 ? "Adult" : "Minor"}</h1>;

-> Minor

1️⃣3️⃣

// URL: /student/10
const { id } = useParams();
console.log(id);

10

1️⃣4️⃣

const students = [
  { id: 1, name: "Amit" },
  { id: 2, name: "Neha" }
];

const result = students.find(s => s.id === 2);
console.log(result.name);

->Neha

1️⃣5️⃣

const [user, setUser] = React.useState({ name: "Ravi", age: 21 });
console.log(user.age);

-> 21

1️⃣6️⃣

const [user, setUser] = React.useState({ name: "Ravi", age: 21 });
setUser({ ...user, age: 22 });
console.log(user.age);

-> 21

1️⃣7️⃣

<Route path="/about" element={<About />} />
-> About

1️⃣8️⃣

<Link to="/dashboard">Dashboard</Link>
-> <Dashboard/>

1️⃣9️⃣

React.useEffect(() => {
  console.log("Mounted");
  return () => console.log("Unmounted");
}, []);

-> Mounted

2️⃣0️⃣

let x = 10;
const [y, setY] = React.useState(10);

x = 20;
setY(20);

console.log(x, y);

-> 20 20


