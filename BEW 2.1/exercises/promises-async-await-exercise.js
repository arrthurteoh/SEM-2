// Exercise 1
function delay(ms) {
  let promise = new Promise((resolve, reject) => {
    // Simulating asynchronous operation using setTimeout
    setTimeout(() => {
      resolve("done");
    }, ms);
  });

  console.log(promise); // Promise {<pending>}
  return promise;
}

delay(2000).then((value) => {
  console.log(value); // "done"
});


//Exercise 2
function step1() {
  let promise = new Promise((resolve, reject) => {
    resolve(1);
  });
  return promise;
}

function step2(value) {
  let promise = new Promise((resolve, reject) => {
    resolve(value + 2);
  });
  return promise;
}

function step3(value) {
  let promise = new Promise((resolve, reject) => {
    resolve(value * 3);
  });
  return promise;
}

step1()
  .then((value) => step2(value))
  .then((value) => step3(value))
  .then((finalValue) => {
    console.log(finalValue); // 9
  });

//Exercise 3
// 3a. Write the maybeFail function
function maybeFail(shouldFail) {
  const promise = new Promise((resolve, reject) => {
    if (shouldFail) {
      reject(new Error('failed'));
    } else {
      resolve('ok');
    }
  });
  return promise;
}

// 3b. Call it with true and log the error message
maybeFail(true)
  .then(value => console.log(value))
  .catch(error => console.log(error.message)); // Logs: failed


// Exercise 4
// 4a & 4b. Async function run() with try / catch
async function run() {
  try {
    let result1 = await step1();
    let result2 = await step2(result1);
    let finalResult = await step3(result2);

    return finalResult; // Returns 9
  } catch (error) {
    console.log("Error: ", error);
  }
}

run()
.then(value => console.log(value));


// Exercise 5
// Helper delay(ms) from Exercise 1
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("done");
    }, ms);
  });
}

// 5a. Three functions with random delays resolving to 'A', 'B', 'C'
function fetchA() {
  const randomMs = Math.floor(Math.random() * 1000) + 200;
  return delay(randomMs).then(() => 'A');
}

function fetchB() {
  const randomMs = Math.floor(Math.random() * 1000) + 200;
  return delay(randomMs).then(() => 'B');
}

function fetchC() {
  const randomMs = Math.floor(Math.random() * 1000) + 200;
  return delay(randomMs).then(() => 'C');
}

// 5b. Sequential execution
async function runSequential() {
  const a = await fetchA();
  const b = await fetchB();
  const c = await fetchC();
  return a + b + c;
}

// 5c. Parallel execution using Promise.all
async function runParallel() {
  const results = await Promise.all([fetchA(), fetchB(), fetchC()]);
  return results.join('');
}

// 5d. Log and compare total elapsed times
async function compareTimes() {
  const seqStart = Date.now();
  const seqResult = await runSequential();
  const seqTime = Date.now() - seqStart;
  console.log(`Sequential result: ${seqResult} (${seqTime}ms)`);

  const parStart = Date.now();
  const parResult = await runParallel();
  const parTime = Date.now() - parStart;
  console.log(`Parallel result: ${parResult} (${parTime}ms)`);
}

compareTimes();