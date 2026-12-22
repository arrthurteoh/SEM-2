// What is Async/Await?
// Syntactic sugar over Promises => Basically it makes Promises easier
// No new functionality, just simpler usages.

async function asyncFunction() {
    let promise1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            // reject('Promise 1 rejected');
            resolve('Promise 1 resolved');
        }, 2000);
    });

    let promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            // reject('Promise 2 rejected');
            resolve('Promise 2 resolved');
        }, 2000);
    });

    try {
        // The "await" keyword waits for the promise to be resolved
        let result1 = await promise1; // Essentially acts like a .then()
        console.log(result1); // Promise 1 resolved

        let combinedPromises = await Promise.all([promise1, promise2]);
        console.log(combinedPromises); // ['Promise 1 resolved', 'Promise 2 resolved']
    } catch (error) {
        console.log("Error: ", error);
    }
}

asyncFunction();
