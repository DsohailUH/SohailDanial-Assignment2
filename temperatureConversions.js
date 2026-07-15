/*    CIS 2336 Fall 2025 Assignment 2

      Celsius <-> Farenheit Coverter
      Author: Danial Sohail
      Date:   

      Filename: temperatureConversions.js
 */
function fahrenheitToCelsius(fTemp) {
      return (fTemp - 32) * 5/9;
}

function celsiusToFahrenheit(cTemp) {
      return (cTemp * 9/5) + 32;
}

console.log( fahrenheitToCelsius(32) );    

console.log( fahrenheitToCelsius(212) );  

console.log( celsiusToFahrenheit(0) );     

console.log( celsiusToFahrenheit(100) ); 