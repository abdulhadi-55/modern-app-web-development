// ============================= Part 1: Nested Loops & Strings =================================
// ====================================       TASK # 20       ===================================


// var firstNames = ["Ali", "Bilal"];
// var lastNames = ["Raza", "Khan"];

// for (var i = 0; i < firstNames.length; i++) {

//     for (var j = 0; j < lastNames.length; j++) {
//         console.log(firstNames[i] + " " + lastNames[j]);
//     }

// }





// ====================================       TASK # 21       ===================================


// var city = prompt("Enter your city name" , "karachi");

// var upper = city.toUpperCase();
// var lower = city.toLowerCase();

// console.log(upper);
// console.log(lower);

// ===========   TASK # 21 (OR)        ==========

// var city = prompt("Enter your city name" , "karachi");

// console.log(city.toUpperCase());
// console.log(city.toLowerCase());






// ====================================       TASK # 22       ===================================





// var sam = prompt("Enter any word that must contain more then 5 letters" , "Javascript");

// var sam1 = sam.length 
// var sam2 = sam.slice(0, 4)

// console.log("Total Length: " + sam1);
// console.log("First Four Characters: " + sam2);






// ====================================       TASK # 23       ===================================




// var sentence = "I am learning JavaScript";
// var result = sentence.indexOf("JavaScript");

// if (result !== -1) {
//     console.log("Found at index: " + result);
// } else {
//     console.log("Not found");
// }





// ====================================       TASK # 24       ===================================









// var name = "JavaScript";
// var first = name.charAt(0);
// var middle = name.charAt(Math.floor(name.length / 2));
// var last = name.charAt(name.length - 1);

// console.log("First character: " + first);
// console.log("Middle character: " + middle);
// console.log("Last character: " + last);






// ====================================       TASK # 25       ===================================






// var sentence = "This is a bad day. Bad weather too.";
// var result1 = sentence.replace("bad", "good");
// var result2 = sentence.replaceAll("bad", "good");

// console.log("Replace: " + result1);
// console.log("ReplaceAll: " + result2);










// ====================================  Mini-Assignment A     ===================================









// var name = prompt("Enter your name:");
// var sentence = prompt("Enter a sentence:");
// var check = sentence.toLowerCase();

// if (check.indexOf("spam") !== -1) {
//     var result = sentence.replace("spam", "***");
//     console.log("Clean Sentence: " + result);
// } else {
//     console.log("Clean Sentence: " + sentence);
// }

// console.log("Formatted Name: " + name);










 
// ============================= Part 2: Numbers, Math & Randomness =============================
// ====================================       TASK # 26       ===================================







// var num = prompt("Enter a decimal number:");



// console.log("Math.round(): " + Math.round(num));
// console.log("Math.floor(): " + Math.floor(num));
// console.log("Math.ceil(): " + Math.ceil(num));





// ====================================       TASK # 27       ===================================



// var dice = Math.floor(Math.random() * 6) + 1;

// console.log("Dice Number: " + dice);

// ----------------------------------------------------------------------------------------------

// var otp = Math.floor(Math.random() * 100) + 1;

// console.log("Random OTP: " + otp);




// ====================================       TASK # 28       ===================================



// var num1 = "45";
// var num2 = "19.99";
// var integer = parseInt(num1);
// var decimal = parseFloat(num2);
// var result = integer + decimal;

// console.log("Integer: " + integer);
// console.log("Decimal: " + decimal);
// console.log("Addition: " + result);





// ====================================       TASK # 29       ===================================





// var num1 = "120";
// var result1 = Number(num1);

// console.log(result1);
// console.log(typeof result1);

// -----------------------------------------------------------------------------------------------

// var num2 = 120;
// var result2 = num2.toString();

// console.log(result2);
// console.log(typeof result2);




// ====================================       TASK # 30       ===================================



// var bill = 123.45678;
// var result = bill.toFixed(2);

// console.log(result);










// ====================================       Mini-Assignment B     ===================================









// var price = prompt("Enter item price:");
// var quantity = prompt("Enter item quantity:");
// price = Number(price);
// quantity = Number(quantity);


// var total = price * quantity;
// var discount = total * 0.10;
// var discountedPrice = total - discount;
// var tax = discountedPrice * 0.05;
// var finalBill = discountedPrice + tax;
// var coupon = Math.floor(Math.random() * 10) + 1;



// console.log("Original Bill: " + total.toFixed(2));
// console.log("Discount: " + discount.toFixed(2));
// console.log("Tax: " + tax.toFixed(2));
// console.log("Final Bill: " + finalBill.toFixed(2));
// console.log("Your Lucky Coupon Number: " + coupon);






// =============================      Part 3: Dates & Times        ==============================
// ====================================       TASK # 31       ===================================




// var today = new Date();
// console.log(today);






// ====================================       TASK # 32      ===================================




// var today = new Date();

// var year = today.getFullYear();
// var month = today.getMonth();
// var day = today.getDay();
// var hours = today.getHours();
// var minutes = today.getMinutes();

// console.log("Year: " + year);
// console.log("Month Index: " + month);
// console.log("Day of Week: " + day);
// console.log("Hours: " + hours);
// console.log("Minutes: " + minutes);




// ====================================       TASK # 33      ===================================




// var today = new Date();
// var eventDate = new Date("December 25, 2026");
// var difference = eventDate.getTime() - today.getTime();
// var days = difference / (1000 * 60 * 60 * 24);

// console.log("Today's Date: " + today);
// console.log("Event Date: " + eventDate);
// console.log("Difference in Milliseconds: " + difference);
// console.log("Remaining Days: " + Math.ceil(days));




// ====================================       TASK # 34      ===================================




// var today = new Date();

// console.log("Original Date: " + today);
// today.setFullYear(2027);
// today.setMonth(5);
// today.setDate(15);

// console.log("Updated Date: " + today);










// ====================================      Mini-Assignment C      ===================================









// var month = prompt("Enter event month (1-12):");
// var day = prompt("Enter event day (1-31):");

// month = Number(month);
// day = Number(day);

// var today = new Date();
// var year = today.getFullYear();
// var eventDate = new Date(year, month - 1, day);
// var eventMonth = eventDate.getMonth() + 1;
// var eventDay = eventDate.getDate();


// if (eventMonth < 10) {
//     eventMonth = "0" + eventMonth;
// }
// if (eventDay < 10) {
//     eventDay = "0" + eventDay;
// }
// console.log("Event Date: " + year + "-" + eventMonth + "-" + eventDay);





// ===========================  Part 4: Functions & Switch Statements    ==========================
// ====================================       TASK # 35      ===================================




// function greetStudent() {
//     alert("Welcome Student!");
// }

// greetStudent();





// ====================================       TASK # 36      ===================================




// function calculateArea(width, height) {
//     var area = width * height;
//     console.log("Area: " + area);
// }

// calculateArea(10, 5);




// ====================================       TASK # 37      ===================================



// function applyDiscount(price, discountPercent) {

//     var discount = price * discountPercent / 100;
//     var finalPrice = price - discount;
//     return finalPrice;

// }

// var result = applyDiscount(1000, 20);
// console.log("Final Price: " + result);




// ====================================       TASK # 38      ===================================




// var globalName = "Hadi";

// function myFunction() {
//     var localName = "Ali";

//     console.log(globalName);
//     console.log(localName);  
// }

// myFunction();

// console.log(globalName);
// console.log(localName);  







// ====================================       TASK # 39      ===================================







// var day = 5;

// switch (day) {
//     case 1:
//         alert("Monday");
//         break;

//     case 2:
//         alert("Tuesday");
//         break;

//     case 3:
//         alert("Wednesday");
//         break;

//     case 4:
//         alert("Thursday");
//         break;

//     case 5:
//         alert("Friday");
//         break;

//     case 6:
//         alert("Saturday");
//         break;

//     case 7:
//         alert("Sunday");
//         break;

//     default:
//         alert("Invalid Day");
// }




// ====================================       TASK # 40      ===================================





// var day = 8;

// switch (day) {
//     case 1:
//         alert("Monday");
//         break;

//     case 2:
//         alert("Tuesday");
//         break;

//     case 3:
//         alert("Wednesday");
//         break;

//     case 4:
//         alert("Thursday");
//         break;

//     case 5:
//         alert("Friday");
//         break;

//     case 6:
//         alert("Saturday");
//         break;

//     case 7:
//         alert("Sunday");
//         break;

//     default:
//         alert("Invalid Day! Please enter a number between 1 and 7.");
// }





// ====================================      Mini-Assignment D      ===================================








// var studentName = "Hadi";
// var biology = 85;
// var chemistry = 90;
// var computer = 95;
// var english = 80;
// var maths = 90;



// function calculateTotal(bio, chem, comp, eng, math) {
//     var total = bio + chem + comp + eng + math;
//     return total;
// }
// function calculatePercentage(total) {
//     var percentage = (total / 500) * 100;
//     return percentage;
// }

// var totalMarks = calculateTotal(
//     biology, chemistry, computer, english, maths
// );
// var percentage = calculatePercentage(totalMarks);
// alert("Student Name: " + studentName);
// alert("Total Marks: " + totalMarks + "/500");
// alert("Percentage: " + percentage + "%");


// var grade = "A";



// switch (grade) {
//     case "A":
//         alert("Grade: A - Excellent!");
//         break;

//     case "B":
//         alert("Grade: B - Very Good!");
//         break;

//     case "C":
//         alert("Grade: C - Good!");
//         break;

//     case "D":
//         alert("Grade: D - Needs Improvement!");
//         break;

//     default:
//         alert("Invalid Grade!");
// }





// ========================== Thanks for you'r time! =========================================