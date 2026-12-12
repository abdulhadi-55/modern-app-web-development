// ==================  Part 1: switch Statements & while Loops   ================
// ================     task 40      ==================




// var choice = prompt("Enter food item number: 1 Burger, 2 Pizza, 3 Biryani, 4 Sandwich");

// switch(choice) {
//     case "1":
//         alert("Burger Price = Rs. 500");
//         break;

//     case "2":
//         alert("Pizza Price = Rs. 1200");
//         break;

//     case "3":
//         alert("Biryani Price = Rs. 350");
//         break;

//     case "4":
//         alert("Sandwich Price = Rs. 250");
//         break;

//     default:
//         alert("Invalid Selection!");
// }





// ================     task 41      ==================



// var i = 1;
//     while (i <= 20) {
//     console.log(i);
//     i++;
// }




// ================     task 42      ==================




// var password;
// do {
//     password = prompt("Enter your password:");
// }
// while (password != "12345");
// alert("Correct Password!");




// ================     task 43      ==================




// console.log("Welcome to My Website!");





// ================     task 44      ==================



// function showMessage() {
//     alert("You clicked the link!");
// }




// ================     task 45      ==================



// function changeText() {
//     document.getElementById("message").innerHTML = "You clicked the button!";
// }



// ================     Mini-Assignment A     ==================



// var choice;
// var order = "";
// var total = 0;

// choice = prompt("Enter food item number (1-4). Enter 0 to finish:");

// while (choice != "0") {

//     switch (choice) {

//         case "1":
//             order = order + "Burger, ";
//             total = total + 500;
//             break;

//         case "2":
//             order = order + "Pizza, ";
//             total = total + 1200;
//             break;

//         case "3":
//             order = order + "Biryani, ";
//             total = total + 350;
//             break;

//         case "4":
//             order = order + "Sandwich, ";
//             total = total + 250;
//             break;

//         default:
//             alert("Invalid Selection!");
//     }

//     choice = prompt("Enter another food item number (1-4). Enter 0 to finish:");
// }

// function showSummary() {
//     alert("Your Order: " + order + "Total Bill: Rs. " + total);
// }









// ================    Part 2: Events, Forms & DOM Manipulation      ==================
// ================                  task 46                         ==================





// function changeImage() {
//     document.getElementById("myImage").src = "https://wallpapers.com/images/hd/photography-nature-background-nu9aq1uufpjvi3k4.jpg";
// }

// function originalImage() {
//     document.getElementById("myImage").src = "https://thewowstyle.com/wp-content/uploads/2015/01/nature-images..jpg";
// }





// ================     task 47      ==================





// function showText() {
//     var inputValue = document.getElementById("userInput").value;
//     document.getElementById("result").innerHTML = inputValue;
// }




// ================     task 48      ==================





// function makeGreen() {
//     document.getElementById("userInput").style.border = "2px solid green";
// }

// function checkField() {
// var inputValue = document.getElementById("userInput").value;

//     if (inputValue === "") {
//         document.getElementById("error").innerHTML = "Please enter your name.";
//     }else {
//         document.getElementById("error").innerHTML = "";
//     }
// }




// ================     task 49      ==================




// function showData() {

//     var userName = document.getElementById("userName").value;
//     var userEmail = document.getElementById("userEmail").value;
//     var userPassword = document.getElementById("userPassword").value;

//     console.log(userName);
//     console.log(userEmail);
//     console.log(userPassword);

// }




// ================     task 50     ==================




// function updateName() {
//     document.getElementById("userName").value = "Hadi";
// }










// ================    Mini-Assignment B    ==================
















// function makeGreen(fieldId) {
//     document.getElementById(fieldId).style.border = "2px solid green";
// }

// function checkName() {
//     var userName = document.getElementById("userName").value;

//     if (userName === "") {
//         document.getElementById("nameError").innerHTML = "Please enter your name.";
//     } else {
//         document.getElementById("nameError").innerHTML = "";
//     }
// }

// function checkEmail() {
//     var userEmail = document.getElementById("userEmail").value;

//     if (userEmail === "") {
//         document.getElementById("emailError").innerHTML = "Please enter your email.";
//     }
//     else {
//         document.getElementById("emailError").innerHTML = "";
//     }
// }

// function checkPassword() {
//     var userPassword = document.getElementById("userPassword").value;

//     if (userPassword === "") {
//         document.getElementById("passwordError").innerHTML = "Please enter your password.";
//     }
//     else {
//         document.getElementById("passwordError").innerHTML = "";
//     }
// }

// function showPreview() {
//     var userName = document.getElementById("userName").value;
//     document.getElementById("preview").innerHTML = userName;
// }

// function submitForm() {
//     var userName = document.getElementById("userName").value;
//     var userEmail = document.getElementById("userEmail").value;
//     var userPassword = document.getElementById("userPassword").value;

//     if (userName === "" || userEmail === "" || userPassword === "") {
//         document.getElementById("summary").innerHTML = "Please fill in all fields.";
//     }
//     else {
//         document.getElementById("summary").innerHTML = "Name: " + userName + "<br>Email: " + userEmail + "<br>Registration Successful!";
//     }
// }

// function resetForm() {
//     document.getElementById("userName").value = "";
//     document.getElementById("userEmail").value = "";
//     document.getElementById("userPassword").value = "";

//     document.getElementById("nameError").innerHTML = "";
//     document.getElementById("emailError").innerHTML = "";
//     document.getElementById("passwordError").innerHTML = "";
//     document.getElementById("preview").innerHTML = "";
//     document.getElementById("summary").innerHTML = "";
// }















// ================    Part 3: DOM Manipulation & Dynamic Elements    ==================
// ================     task 51      ==================





// function readAndChange() {

//     var oldText = document.getElementById("myParagraph").innerHTML;
//     alert(oldText);
//     document.getElementById("myParagraph").innerHTML = "This is the updated paragraph text!";

// }







// ================     task 52      ==================







// function updateParagraph() {

//     var paragraphs = document.getElementsByTagName("p");
//     var oldText = paragraphs[2].innerHTML;
//     alert(oldText);
//     paragraphs[2].innerHTML = "This is my updated third paragraph.";

// }





// ================     task 53      ==================





// function showElements() {

//     var heading = document.getElementById("myHeading");
//     var paragraphs = document.getElementsByTagName("p");

//     console.log(heading.innerHTML);
//     console.log(paragraphs[0].innerHTML);
//     console.log(paragraphs[1].innerHTML);

// }








// ================     task 54      ==================





// function showChildren() {

//     var parent = document.getElementById("parent");
//     var children = parent.childNodes;

//     console.log(children[1].innerHTML);
//     console.log(children[3].innerHTML);
//     console.log(children[5].innerHTML);

// }










// ================     task 55      ==================






// function showSiblings() {

//     var middleItem = document.getElementById("middleItem");
//     var previousItem = middleItem.previousSibling;
//     var nextItem = middleItem.nextSibling;

//     console.log("Previous Item: " + previousItem.innerHTML);
//     console.log("Next Item: " + nextItem.innerHTML);

// }









// ================    Mini-Assignment C    ==================

// function toggleAnswer(questionId) {

//     var question = document.getElementById(questionId);
//     var parent = question.parentNode;
//     var answer = parent.getElementsByTagName("p")[0];

//     console.log(parent.innerHTML);

//     if (answer.style.display === "none") {
//         answer.style.display = "block";
//     } else {
//         answer.style.display = "none";
//     }
// }










// ================    Part 4: DOM Manipulation & Dynamic Content    ==================
// ================     task 56      ==================







// function findParents() {

//     var paragraph = document.getElementById("myParagraph");
//     var parent = paragraph.parentNode;
//     var grandparent = parent.parentNode;

//     console.log("Parent Element: " + parent.innerHTML);
//     console.log("Grandparent Element: " + grandparent.innerHTML);

// }




// ================     task 57      ==================








// function showProduct() {

//     var button = document.getElementById("productButton");
//     var productCard = button.parentNode;
//     var productName = productCard.getElementsByTagName("h3")[0].innerHTML;
//     var productPrice = productCard.getElementsByTagName("p")[0].innerHTML;

//     alert("Product Name: " + productName +  " / " + productPrice);

// }











// ================     task 58      ==================






// function showListChildren() {

//     var list = document.getElementById("myList");

//     console.log("First Child:");
//     console.log(list.firstChild);
//     console.log("Last Child:");
//     console.log(list.lastChild);
//     console.log("All Child Nodes:");
//     console.log(list.childNodes);

// }












// ================     task 59      ==================








// function highlightItem() {

//     var selectedItem = document.getElementById("selectedItem");
//     var previousItem = selectedItem.previousSibling;
//     var nextItem = selectedItem.nextSibling;

//     console.log("Previous Item: " + previousItem.innerHTML);
//     console.log("Next Item: " + nextItem.innerHTML);
//     selectedItem.style.backgroundColor = "yellow";

// }















// ================     task 60      ==================











// function updateElements() {

//     var middle = document.getElementById("middleChild");
//     var parent = middle.parentNode;
//     var first = parent.firstChild;
//     var last = parent.lastChild;
//     var previous = middle.previousSibling;
//     var next = middle.nextSibling;

//     console.log("Parent Element: " + parent.innerHTML);
//     console.log("First Child: " + first.innerHTML);
//     console.log("Last Child: " + last.innerHTML);

//     previous.innerHTML = "Updated First Paragraph";
//     middle.innerHTML = "Updated Middle Paragraph";
//     next.innerHTML = "Updated Last Paragraph";

// }
















// ================ Mini-Assignment D ================











// function addToCart(buttonId) {

//     var button = document.getElementById(buttonId);
//     var product = button.parentNode;
//     var productName = product.getElementsByTagName("h3")[0].innerHTML;
//     var productPrice = product.getElementsByTagName("p")[0].innerHTML;
//     var previousProduct = product.previousSibling;
//     var nextProduct = product.nextSibling;

//     console.log("Selected Product: " + productName);

//     if (previousProduct !== null && previousProduct.nodeType === 1) {

//         console.log("Previous Product: " + previousProduct.getElementsByTagName("h3")[0].innerHTML);

//     }

//     if (nextProduct !== null && nextProduct.nodeType === 1) {

//         console.log("Next Product: " + nextProduct.getElementsByTagName("h3")[0].innerHTML);

//     }

//     var oldCart = document.getElementById("cartSummary").innerHTML;

//     if (oldCart === "Your cart is empty.") {
//         document.getElementById("cartSummary").innerHTML = productName + " - " + productPrice;
//     }else {
//         document.getElementById("cartSummary").innerHTML = oldCart + "<br>" + productName + " - " + productPrice;
//     }

// }

