// "1.  Создайте функцию, которая принимает два аргумента. Оба
//  аргумента являются целыми числами, a и b. Возвращает true, если
//  одно из них равно 10 или их сумма равна 10."
// function add(a,b){
//     if (a==10 || b==10 || a+b==10){
//         return true;
//     }
//     return false;
// }
// console.log(add(9,10))
// console.log(add(9,9))
// console.log(add(9,1))
// "2.  Напишите функцию, которая проверяет, является ли сумма двух введенных пользователем чисел простым числом."
// function sumOfPrime(a,b){
//     let sum =a+b;
//     for (let i=2; i<sum; i++){
//         if (sum%i==0){
//             return false;
//         }
//         return true;
//     }
// } 
// console.log(sumOfPrime(5,7))
// console.log(sumOfPrime(2,9))
// 3. Напиши функцию, которая возвращает N-ное число в последовательности Фибоначчи.
// function fibonacciNum(n) {
//   if (n === 1 || n === 2) return 1;
//   let a = 1, b = 1;
//   for (let i = 3; i <= n; i++) {
//     let next = a + b;
//     a = b;
//     b = next;
//   }
//   return b;
// }
// console.log(fibonacciNum(5)); 
// console.log(fibonacciNum(8)); 
// 4.  Создайте функцию, которая принимает базовое число и показатель степени и возвращает расчет. 
// function calaulateExponent(a,b){
//     let sum = Math.pow(a,b);
//     return sum;
// }
// console.log(calaulateExponent(5,5))
// console.log(calaulateExponent(10,10))
// 5. Напишите функцию, которая принимает двузначное число
//  и определяет, является ли оно наибольшим из двух
//  возможных чисел.
// function add(a){
//     let s1=a%10;
//     let s2=Math.floor(a/10);
//     let sum=s1*10+s2;
//     if (a>sum){
//         return true;
//     }
//     return false;
// }
// console.log(add(27))
// console.log(add(43))
// 6. Напишите функцию, которая возвращает true, если в
//  заданном диапазоне есть хотя бы одно простое число, и false в
//  противном случае.
// function isPrime(num) {
//   if (num < 2) return false;
//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) return false;
//   }
//   return true;
// }

// function primeInRange(start, end) {
//   for (let i = start; i <= end; i++) {
//     if (isPrime(i)) return true;
//   }
//   return false;
// }
// console.log(primeInRange(10, 15)); 
// console.log(primeInRange(62, 66));
// 7.  Напишите функцию, которая вычисляет сумму  квадратов в сетке квадратов 1^2+...+n^2.
// function add(a){
//     let cnt=0;
//     for (let i=1; i<=a; i++){
//         let sum=Math.pow(i,2);
//         cnt+=sum;;
//     }
//         return cnt;
// }
// console.log(add(2))
// console.log(add(4))
// 8. Напишите функцию, которая принимает число a и
//  находит недостающий показатель x так, чтобы a,
//  возведенный в степень x, равнялся b.
// function solveForExp(a, b) {
//   let x = Math.log(b) / Math.log(a);
//   return x;
// }
// console.log(solveForExp(2, 1024)); 
// console.log(solveForExp(4, 1024)); 
// 9. Напишите функцию, которая принимает два числа в качестве
//  аргументов и возвращает наибольший общий делитель этих двух чисел.
// function gcd(a, b) {
//   while (b !== 0) {
//     [a, b] = [b, a % b];
//   }
//   return a;
// }
// console.log(gcd(3,5))
// console.log(gcd(14,28))
// 10.Напишите функцию, проверяющую, образуют ли эти числа
//  возрастающую арифметическую последовательность. 
"awdawdajdmaw?????????????????????"
// 11. Напишите функцию, которая находит сумму цифр заданного числа.
// function sumOfDigits(num) {
//   let sum = 0;
//   const digits = String(num);
//   for (let i = 0; i < digits.length; i++) {
//     sum += Number(digits[i]);
//   }
//   return sum;
// }
// console.log(sumOfDigits(12345)); 
// console.log(sumOfDigits(4359));  



