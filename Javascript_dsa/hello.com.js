
function fn(callback){
    console.log("Hello");
    callback('data')
}

fn((data)=>{console.log(data)});

function fn2(data){
    console.log(data)
}




// for (var i = 0; i < 5; i++) {
//     setTimeout(() => { console.log(i) }, 100)
// }

// console.log(5 + 5 + "5")

// const { a, b, c } = { a: 10, b: 20, c: 30 }

// em and rem  --> em is relative to parent’s font-size. rem is relative to root’s font-size.
// z-index --> Works on positioned elements only, higher value means the element will be in front of the others

// Difference between inline, block, and inline-block elements?
// inline: flows with text (<span>, <a>). Cannot set width/height.
// block: starts on new line (<div>, <p>). Takes full width.

// What are void elements in HTML?
// Elements that cannot have children or closing tags (e.g. <img>, <input>, <br>).

// Difference between id and class attributes?
// id: unique identifier, one per page.
// class: reusable for multiple elements.

// What is the difference between localStorage, sessionStorage, and cookies?
// localStorage: permanent until cleared.
// sessionStorage: cleared on browser close.

// Difference between <noscript> and <script>?
// <noscript> provides fallback content when JS is disabled. <script> executes JavaScript.

// Difference between visibility: hidden and display: none?
// visibility: hidden: element invisible but takes space.
// display: none: element removed from layout.

// What is the <meta> tag in HTML?
// The <meta> tag provides metadata about the HTML document. It can define things like character encoding, the document's 
// viewport settings, and SEO information like keywords and descriptions.

// How do you ensure responsive design in web development?










// const user = {
//   name: "Rohit",
//   age: 26
// };

// Object.seal(user);

// user.age = 30;
// user.city = "Delhi";
// delete user.name;

// console.log(user);

const myName = "Rohit Kumar Singh"