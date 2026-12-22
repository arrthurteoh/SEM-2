const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        let age = 21 // Changed from 15 so it resolves instead of rejecting
        if (age < 21) {
            reject("You may not enter the bar")
        } else {
            resolve("You may enter the bar")
        }
    }, 2000)
})

console.log(promise)

// You need to use something called Then and Catch
 promise
  .then(value => console.log(value)) //Promise is resolved!
  .catch(error => console.log("Error: ", error))
  .finally(() => console.log('Promise settled!')); //O: Can you put an argument in .finally?
  // Techincally, you can. But why? The value will always be undefined.

let promiseChain = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(1)
        //reject("I just want to simulate an error with Promise Chaining");
    }, 1000);
})

promiseChain
    .then(value => {
        console.log("First .then() value: ",value); // 1
        return value + 1; // Pass the updated value to the next then
    })
    .then(value => {
        console.log("Second .then() value: ",value); 
        // Error Propagation - to spread, multiply, or transmit something
        // Meaning you are transmitting an error mid-way.
        throw new Error("Error in the second promise")// Toggle this time to see the difference
        return value + 5; 
    })
    .then(finalValue => {
        console.log("Final value of last .then() value: ",finalValue); // 3
    })
    .catch(error => console.log('Error:', error))// If reject() is called, it will jump here.
    .finally(() => console.log("Clean-up actions"));// This will run no matter if promise is successful or failed.

// Promise API (Promise.all())

const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('Promise 1 completed');
    }, 2000);
});

const promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        //resolve('Promise 2 completed');
        reject('Promise 2 error');
    }, 1000);
});

Promise.all([promise1, promise2])
    .then(values => console.log(values)) // ['Promise 1 completed', 'Promise 2 completed']
    .catch(error => console.log('Error:', error));