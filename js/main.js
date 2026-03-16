// let product = ["laptop", "mobile", "tablet" ,"pencil", "watch","hedphone","bluthoot"];
// let ul = document.getElementById("list");


// let li = document.createElement("li");
// li.innerText = "laptop";
// console.log(li);
// let li2 = document.createElement("li");
// li2.innerText = "mobile";
// console.log(li2);
// for(let i = 0; i<product.length; i++){
//   let li = document.createElement("li");
//   li.innerText = product[i];
//   ul.appendChild(li);
// }
  
// }
// for(let i = 1; i<=100; i++){
//   let div = document.createElement("div");
//   div.innerText= "card" + i;
//   document.body.appendChild(div)
// }


// document.getElementById("btn").addEventListener("click", function(){
//   let list = document.getElementById("list");
//   list.innerHTML = "";

//   for(let i = 1; i<=1; i++){
//     let li = document.createElement("h4");
//     li.innerText = "hello i am a developer";
//     list.appendChild(li);
//   }
// })

// while(consdition){
//   code
// }

// let i = 0;

// while(i<=10){
//   console.log(i);
//   i++;

// }

// let random = Math.floor(Math.random() * 10)
// let guess = 0;

// while(guess !== random){
//   guess = number(prompt("guess number (0-9)"));
// }alert("correct")

// function startGame (){
//   let random = Math.floor(Math.random() * 10) ;
//   let guess = -1;

//   while(guess !== random){
//     guess = Number(prompt("guess number (0-9)"))
//   }
//   alert("Correct");
// }

// let i = 1;
// do{
//   console.log(i);
//   i++;
  
// }
// while(i<= 10);

// function checkPass() {
//   let pass;
//   do{
//     pass = prompt("Enter Your Password");
//   }
//   while(pass !== "1234")
//     alert("Access Granted");
// }


//Arrray Mehods....(
// push,
// pop,
// shift,
// unshift,
// map,
// filter,
// find,
// reduce,
// sort,
// some,
// every...
//    )


// let i =1;
// do{
//   console.log(i);
//   i++;
  
// } while( i<=100);

// let students = ["sayed", "hasan", "jahid", "jonahid", "jabed"];

// document.getElementById("show").addEventListener("click", function(){
//   let ul = document.getElementById("list");
//   ul.innerText = "";

//   for(let s of students ){
//     let li = document.createElement("li");
//     li.innerText = s;
//     ul.appendChild(li);
//   }
// })

// let number = [10, 20, 30, 40];

// number.forEach(function(num){
//   console.log(num);
  
// }),

// function calculate (){
//   let price = [400,500,900,300];
//   let sum = 0;

//   price.forEach(function (price){ 
//     sum += price;
//   })
//   document.getElementById("total").innerText =  "total  " + sum  + " Taka";
// }


// let task =[];

// function addList (){
//     let value = document.getElementById("task").value;
//     task.push(value);
//     show();
// }
// function show(){
//     let output = "";
//     task.forEach(function(s){
//         output += "<li> " + s +"</li>"
//     });
//     document.getElementById("list").innerHTML = output;
// }

// let card = ["bag", "watch" , "book", "pen"];

// function removeList(){
//     card.unshift("hasan");
//     document.getElementById("result").innerText= card;
// }

// let price = [100,200,300,400];
// function addVat(){
//     let update = price.map(function(p){

//         return p +p*0.15
//     });
//     document.getElementById("result").innerText = update;
// }

// let marks = [39,40,50,70,60,90,23,45,67,98];

// function showPass(){
//     let passed = marks.filter(function(p){

//         return p >=50;
//     })
//     document.getElementById("result").innerText = passed;
// }

// let user = ["sayed", "hasan", "alamgir", "masud"];

// function search(){
//     let name = document.getElementById("name").value;
//     let result = user.find(function(u){
//         return u === name;

//     })
//     document.getElementById("result").innerText = result || "not found";
// }
// let price = [300,400,500,600];

// function total (){
//     let sum = price.reduce(function(c,d){

//         return c+d
//     })
//     document.getElementById("result").innerText= sum;
// }

// let marks = [40,50,60,33,90];
// function check(){
//     let fail= marks.some(function(m){
//         return m < 50

//     })
//     document.getElementById("result").innerText = fail;
// }
 
// let students = JSON.parse(localStorage.getItem("students")) || [];
// function addStudent(){
//     let name = document.getElementById("name").value;
//     let marksInput = document.getElementById("marks").value;
//     let marks = Number(marksInput);
//     if( name === "" || marksInput === ""){
//         alert("Please Fill The Input Box");
//         return;
//     }

//     let student = {
//          name:name,
//          marks:marks,
//     };
//     students.push(student);
//     localStorage.setItem("students", JSON.stringify(students));
//     document.getElementById("name").value = "";
//     document.getElementById("marks").value = "";
//     alert("Student Added Successfully")
// }
// function renderList(title , list){

//     let html = `<div class="result-title"> ${title} </div>`;
//     if(list.length === 0){
//         html += "<p>No Student Records Found</p>"
//     } else{
//         list.forEach(function(s){

//             html += `
//             <div class="student-item">
//             <span> ${s.name} </span>
//             <span style="color:${s.marks >=33 ? '#10b981': '#ef4444'}"> ${s.marks}</span>
//             </div>`;
//         })
//     }
//     document.getElementById("output").innerHTML = html;
// };

// function showStudent(){
//     renderList("All Students",students)
// }
// function showPass(){
//     let passStudent = students.filter( s => s.marks >=33);
//     renderList("All Passed Student", passStudent);

// }
// function showFail(){
//     let failStudent = students.filter(s => s.marks < 33);
//     renderList("All Failed Student",failStudent);
// }
// function averageMarks(){
//     if(students.length === 0){
//         document.getElementById("output").innerHTML = 
//         "<div>No Data Found</div>"
//         return;
//     }
//     let total = students.reduce (( sum , s) => sum + s.marks, 0);
//     let avg = (total / students.length).toFixed(2);
// document.getElementById("output").innerHTML = `<div>Average Score: ${avg}</div>`;
// };

// function topStudent(){
//     if(students.length === 0){
//         document.getElementById("output").innerHTML = "<div>No Data Found</div>"
//         return;
//     }
//     let top = students.reduce((prev , current) => (current.marks > prev.marks ) ? current : prev );
// document.getElementById("output").innerHTML =` <div class="result-title">Top Student </div>
// <div class="student-item"> 
//     <h2>
//          ${top.name}
//     </h2>
//     <h2> 
//     ${top.marks}
//     </h2>
// </div>`
// };
// function searchStudent (){
//     let search = document.getElementById("search").value.toLowerCase();
//     let result = students.filter(s => s.name.toLowerCase().includes(search));
//     renderList("Search Result", result);
// }

// let product= [
//     {name:"laptop", price:8000},
//      {name:"Mobile", price:82000},
//      {name:"Watch", price:83000},
//      {name:"glass", price:84000},
// ];

// let productHTML = product.map(product => {
//     return `
//     <div class="product">
//     <h3> ${product.name} </h3>
//     <p>${product.price} </p>
//     </div>`;
// })

// document.getElementById("productContainer").innerHTML = productHTML;

// let student= [
//     {name:"sayed", marks:80},
//      {name:"hasan", marks:60},
//      {name:"jahid", marks:70},
//      {name:"joy", marks:88},
// ];

// let container = document.getElementById("studentContainer");
// student.forEach(function(student){
//     let div = document.createElement("div");
//     div.className = "student";
//     div.innerHTML = `<h3>${student.name}</h3>
//     <p>${student.marks}</p>`;
//     container.appendChild(div);
// })




// function sayed (){
//     let number = Math.floor(Math.random()*100);
//     document.getElementById("result").innerText = number
// }
// console.log (Math.floor(Math.random()*20));


