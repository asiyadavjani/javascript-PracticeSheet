// Task 1:
//  Identify which of the following variable names are legal and
// which are illegal:
// a) myVariable
// b) 123variable
// c) _special
// d) first name
// e) 7eleven
// f) $price
// g) your-variable



//////////// Legal Variables //////////////
// (a) var myVariable;
// (c) var _special;
// (f) var $price;

//////////// Illegal Variables /////////////
// (b) var 123variable;
// (d) var first name;
// (e) var 7eleven;
// (g) var your-variable;


// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''

// Task 2: Assignment Operators
// - Create a variable named total and initialize it to 10.
// - Use the += operator to add 5 to total.
// - Use the -= operator to subtract 3 from total.
// - Use the *= operator to multiply total by 2.
// - Use console.log() to display the final value of total.




//  var total = 10;
//  total += 5;
//  total -= 3;
//  total *= 2;
//  console.log(total);////////////////24


// '''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''

// Task 3: Prompt and Variables (Math):
// Ask the user for two numbers using prompt and store them in variables.Then,
// calculate and display the sum of those numbers.



// var num1 = +prompt("Enter First Number:");
// var num2 = +prompt("Enter Second Number:");

// var sum = num1 + num2 ;
// console.log(sum);

// ''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''

// Task 4: String Concatenation:
// Create variables for a book title, author, and year of publication. Use string
// concatenation to create a sentence that introduces the book.
// For example, "The book 'Title' by Author was published in Year."


// var bookTitle = prompt("Enter Book Title :");
// var author = prompt("Enter Author Name :");
// var published = prompt("Enter Year Of Publication :");

// var message = "The Book" + " " + bookTitle + " " + "by" +" "+ author +" "+ "was published in " + published +".";
// console.log(message);


// ''''''''''''''''''''''''''''''''''''''''''''''''''''''

// Task 5: Checking Even or Odd
// - Create a program that prompts the user to enter a number.
// - Use an if-else statement to check if the number is even or odd.
// - Display a message indicating whether the number is even or odd.


// let number = +prompt("Enter A Number :");
// if(number % 2 === 0){
//     console.log(number +" is Even Number");
    
// }
// else{
//     console.log(number +" is Odd Number");
    
// }

// ''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''


// Task 6: Grade Calculation
// Create a program that prompts the user to enter their exam score (out of 100).
// Use if-else statements to determine the letter grade based on the - following
// scale:
// - 90-100: A
// - 80-89: B
// - 70-79: C
// - 60-69: D
// - Below 60: F


// var percentage = +prompt("Enter our Percentage (Out of 100) ;");
// if(percentage >= 90 && percentage <=100){
//     console.log("A grade");
    
// }
// else if(percentage >= 80 && percentage <=89){
//     console.log("B grade");
    
// }else if(percentage >= 70 && percentage <=79){
//     console.log("C grade");
    
// }else if(percentage >= 60 && percentage <=69){
//     console.log("D grade");
    
// }
// else{
//     console.log("F grade");
    
// }



// ''''''''''''''''''''''''''''''''''''''''''''''''''''''

// Task 7: 
// Maximum of Three Numbers
// Create a program that prompts the user to enter three numbers.
// Use if-else statements to find and display the maximum of the three numbers.


// var num1 = +prompt("Enter First number :");
// var num2 = +prompt("Enter Second number :");
// var num3 = +prompt("Enter Third number :");

// if (num1 > num2 && num1 > num3){
//     console.log(num1 + " is Greater Number");
    
// }
// else if (num2 > num1 && num2 > num3){
//     console.log(num2 + " is Greater Number");
    
// }

// else{
//     console.log(num3 + " is Greater Number");
    
// }


// '''''''''''''''''''''''''''''''''''

// Task 8: Odd or Even Sum
// Write a program that calculates the sum of all even numbers from 1 to 100 using
// a loop and the post-increment operator. Display the sum.


// var sum = 0;
// for (let i = 1; i <= 100; i++) {
//    if (i %2 === 0) {
//     sum+=i;
//    }
    
// }
// console.log(sum);

// '''''''''''''''''''''''''''''''''''''''''''''''''\


// Task 9:
//  Output ?
//  a = ? , b= ? , c =? , result =?
// 1) var a=5; b=3; c=7; result = a++ - ++c + b + ++c - b++ ;
// 2) var a=1; b=2; c=0; result = ++a - --a + ++c + c - a++ + --b ;
// 3) var a=2; b=4; c=6; result = a++ - --b + c-- + b++ - ++c;
// 4) var a=10; b=5; c=8; result = ++a + --b - c++ - ++c + b--;
// 5) var a= 3; b=2; c=1; result = b-- - --a + ++c - a++ + ++b - a;
// 6) var a=1; b=5; c=3; result = ++c + a-- - b++ + c-- - --a;
// 7) var a=7; b=0 c=1; result = ++c - a-- + --b + b++ - --c + c;
// 8) var a=3; b=4; c=9; result = --a + ++b + c-- - b++ + ++c - --c - --b;
// 9) var a=6; b=1; c=3; result = c++ - b + a-- - --c + b ;
// 10) var a=10; b=5; c=8; result = a + --b - c - ++c + b-- + a++ ;



//  var a=5; var b=3; var c=7;   var result = a++  -  ++c +  b + ++c - b++ ;
//           5   -   8 +  3 + 9 - 3

// console.log(result);
//                       result =  6
// .................................................
// var a = 1;
// var b = 2;
// var c = 0;
// result = ++a - --a + ++c + c - a++ + --b ;
// //        2  - 1 + 1 + 1 - 2 +1 +1
//              1   +    2  -  1 + 1
//              3
//              console.log(result);
// answer 3

// // .....................
// // 3)
//  var a=2; var b=4; var c=6;   var result =  a++ - --b + c-- + b++ - ++c; 
// //     3     3=>4     5=>6                  2   -   3 +  6  + 3   - 6
// //                       result =  2
// // console.log(result);

// // 4)
//  var a=10; var b=5; var c=8;   var result =  ++a + --b - c++ - ++c + b--; ;
// //     11     4=>3    9=>10                 11   +   4 -  8  - 10  + 4
// //                       result =  1
// // console.log(result);



// // 5)
//  var a=3; var b=2; var c=1;   var result =  b-- - --a + ++c - a++ + ++b - a;
// //   2=>3     1=>2      2                   2   -   2 +  2  - 2   + 2   - 3
// //                       result =  -1
// // console.log(result);

// // 6)
//  var a=1; var b=5; var c=3;   var result = ++c + a-- - b++ + c-- - --a;
// //   0=>-1     6     4=>3                  4   +   1 -  5  + 4   - -1
// //                       result =  5
// // console.log(result);

// // 7)
//  var a=7; var b=0; var c=1;   var result = ++c - a-- + --b + b++ - --c + c ;
// //     6    -1=>     2=>1                  2   -   7 + (-1)+ (-1) - 1  + 1
// //                       result =  -7
// // console.log(result);

// // 8)
//  var a=3; var b=4; var c=9;   var result = --a + ++b + c-- - b++ + ++c - --c - --b;
// //     2    5=>6=>5    8=>9=>8             2   +   5 +  9  - 5   + 9   -  8  - 5
// //                       result =  7
// // console.log(result);

// // 9)
//  var a=6; var b=1; var c=3;   var result =  c++ - b + a-- - --c + b ;
// //     5     1     4=>3                     3   - 1 +  6  - 3   + 1
// //                       result =  6
// // console.log(result);

// // 10)
//  var a=10; var b=5; var c=8;   var result = a + --b - c - ++c + b-- + a++ ; 
// //    11     4=>3    9                     10 +   4 - 8 - 9   + 4   +10
// //                       result =  11
// // console.log(result);


// ''''''''''''''''''''''''''''''''''''''''

// Task 10: Output ?
// For each of the following expressions, what will be the output? Write 'true',
// 'false', 'undefined', or the actual value
// 1. console.log(undefined && false);
// 2. console.log(true && false);
// 3. console.log(true && undefined);
// 4. console.log(undefined && undefined);
// 5. console.log('undefined' || 'true');
// 6. console.log(null || 'true');
// 7. console.log(null || undefined);
// 8. console.log(null && true || false);
// 9. console.log(null && true || false && true);
// 10. console.log(null && true || true && true);
// 11. console.log((null && true) || (true && 1));

// answerrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr

// 1.
//  console.log(undefined && false);  // undefined
// // 2. 
// console.log(true && false); //false
// // 3.
//  console.log(true && undefined); //undefined
// // 4.
//  console.log(undefined && undefined); //undefined
// // 5.
//  console.log('undefined' || 'true'); // undefined      string
// // 6.
//  console.log(null || 'true'); //true      string
// // 7. 
// console.log(null || undefined); //undefined
// // 8. 
// console.log(null && true || false); //false
// // 9. 
// console.log(null && true || false && true); //false
// // 10.
//  console.log(null && true || true && true); //true
// // 11.
//  console.log((null && true) || (true && 1)); //1
