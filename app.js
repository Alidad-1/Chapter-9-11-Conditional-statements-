// Question # 1
document.write(`Question # 1<br>`);
document.write(`Greeting<br>`);
var city = prompt(`Enter your city name`);
if(city == 'karachi'){
    document.write(`Welcome to the city of lights`);
}else{
    document.write(`what??`);
};
// Question # 2
document.write(`<br>Question # 2<br>`)
document.write(`Gender<br>`)
var gender = prompt(`tell me your gender`);
if (gender == 'male') {
    document.write(`Good morning Sir`);
}else if (gender == 'female') {
    document.write(`Good morning Mam`);
    
}
// Question # 3 
document.write(`<br>Question # 3<br>`);
document.write(`Traffic signal<br>`);
var trafic_light = prompt(`what is the color of traffic light`);
if (trafic_light == 'green') {
    document.write(`move now`);
}else if (trafic_light == 'yellow') {
    document.write(`Ready to move`);
}else if (trafic_light == 'red') {
    document.write(`Must stop`);
}

// Question # 4
document.write(`<br>Question # 4<br>`);
document.write(`Fuel Indicator <br>`);
var fuel = prompt(`Enter the fuel which showing dashboard`);
if (fuel <= 0.25 ) {
    document.write(`Refill your tank`);
}else{
    document.write(`enjoy`);

}

// Question # 5
document.write(`<br>Question # 5<br>`);
document.write(`Checking Conditions<br>`);
// a. 
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
};
// b. 
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
// c. 
var c = 12;
if (++c === 13){
alert("condition c1 is true");
}
if (c === 13){
alert("condition c2 is true");
}
if (++c < 14){
alert("condition c3 is true");
}
if(c === 14){
alert("condition c4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
// e. 
if (true){
alert("e True");
}
if (false){
alert("e False");
}
// f. 
if("car" < "cat"){
alert("car is smaller than cat");
}

// Question # 6
document.write(`<br>Question # 6<br>`);
document.write(`Markesheet Calculator <br>`);
var obtainedMarks_subject_1 = +prompt(`Enter your subject 1 obtained marks`);
var obtainedMarks_subject_2 = +prompt(`Enter your subject 2 obtained marks`);
var obtainedMarks_subject_3 = +prompt(`Enter your subject 3 obtained marks`);
var totalmarks_subject_1 = +prompt(`Enter the total total marks of subject 1`);
var totalmarks_subject_2 = +prompt(`Enter the total total marks of subject 2`);
var totalmarks_subject_3 = +prompt(`Enter the total total marks of subject 3`);
var sum_of_total_obtained_marks = obtainedMarks_subject_1 + obtainedMarks_subject_2 + obtainedMarks_subject_3 ;
var sum_of_total_marks = totalmarks_subject_1 + totalmarks_subject_2 + totalmarks_subject_3 ;
var percentage = (sum_of_total_obtained_marks / sum_of_total_marks )*100;
if (percentage >= 80 ) {
    document.write(`<br>Total Marks is ${sum_of_total_marks}<br>`);
    document.write(`Obtained Marks ${sum_of_total_obtained_marks}<br>`);
    document.write(`Percentage ${percentage}%<br>`);
    document.write(`Grade : A-one <br>`);
    document.write(`Excellent<br>`);
}else if (percentage >= 70 ) {
    document.write(`<br>Total Marks is ${sum_of_total_marks}<br>`);
    document.write(`Obtained Marks ${sum_of_total_obtained_marks}<br>`);
    document.write(`Percentage ${percentage}%<br>`);
    document.write(`Grade : A <br>`);
    document.write(`Good<br>`);
}else if (percentage >= 60 ) {
    document.write(`<br>Total Marks is ${sum_of_total_marks}<br>`);
    document.write(`Obtained Marks ${sum_of_total_obtained_marks}<br>`);
    document.write(`Percentage ${percentage}%<br>`);
    document.write(`Grade : B <br>`);
    document.write(`You need to improve<br>`);
}else if (percentage <= 60 ) {
    document.write(`<br>Total Marks is ${sum_of_total_marks}<br>`);
    document.write(`Obtained Marks ${sum_of_total_obtained_marks}<br>`);
    document.write(`Percentage ${percentage}%<br>`);
    document.write(`Grade : Fail <br>`);
    document.write(`Sorry<br>`);
}else{
    document.write(`Sorry something went wrong`);
}


// Question # 7
document.write(`<br><br>Question # 7<br>`);
document.write(`Markesheet Calculator <br>`);
var player_1 = +prompt(`Enter a number which the second player can't guess`);
var player_2 = +prompt(`Guess the number which stored the first person`);
if (player_1 == player_2) {
    document.write(`“Bingo! Correct answer”.`);
}else if(player_1 <= player_2 && player_2 <=10){
    document.write(`“Close enough to the correct answer”. `)
    var tryagain = prompt(`enter the number again you have one more chance`);
     document.write(`<br> ${tryagain}`)

   if (tryagain == player_1) {
     document.write('“Bingo! Correct answer”.')
     document.write(`<br> ${tryagain}`)
     
   };
};



// Question # 8
document.write(`<br><br>Question # 8<br>`);
document.write(`Number is divisible by 3 <br>`);
var take_number = prompt(`Enter the number`);
if (take_number%3==0) {
    document.write(`Your given number is completly divisible by 3`);
}else{
    document.write(`you'r number is not complete divisible by 3`);
}


// Question # 9
document.write(`<br><br>Question # 9<br>`);
document.write(`Even / Odd <br>`);
var take_number = prompt(`Enter the number and get check the give number is EVEN / ODD`);
if (take_number%2==0) {
    document.write(`Even `);
}else{
    document.write(`Odd`);
}



// Question # 10
document.write(`<br><br>Question # 10<br>`);
document.write(`Check the Temperature <br>`);
var Temperature = prompt(`Enter the temperature which you feel`);
if (Temperature >= 40) {
    document.write(`It's too hot outside`);
}else if (Temperature >= 30) {
    document.write(`The Weather today is Normal.`);
}else if (Temperature >= 20) {
    document.write(`Today’s Weather is cool.`);
}else if (Temperature >= 10) {
    document.write(`OMG! Today’s weather is so Cool.`);
}



// Question # 11
document.write(`<br><br>Question # 11<br>`);
document.write(`Calculator <br>`);
var first_number = prompt(`Enter the first number which you want to calculate`);
var Operator = prompt(`+ , - , / , * , %`);
var second_number = prompt(`Enter the first number which you want to calculate`);
if (Operator == '+') {
    document.write(`${first_number+second_number}`);
}else if (Operator == '-') {
    document.write(`${first_number-second_number}`);
}else if (Operator == '/') {
    document.write(`${first_number/second_number}`);
}else if (Operator == '*') {
    document.write(`${first_number*second_number}`);
}else if (Operator == '%') {
    document.write(`${first_number%second_number}`);
}else{
    document.write(`this operator is in under construction`);
}