"use strict";
function process(callback) {
    callback(42);
}
process((num) => console.log(num)); 
