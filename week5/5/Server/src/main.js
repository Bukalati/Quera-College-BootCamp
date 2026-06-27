// use request function to send a fake request to a server
const request = require("./request");

function checkPerformance(requestCount) {
  // YOUR CODE HERE
  return new Promise((resolve) => {
    let success = 0;
    let successCount = 0;
    let failure = 0;
    let failureCount = 0;
    let finished = 0;
    for (let i = 0; i < requestCount; i++) {
      request()
        .then((time) => {
          success += time;
          successCount++;
        })
        .catch((time) => {
          failure += time;
          failureCount++;
        })
        .finally(() => {
          finished++;
          if (finished === requestCount) {
            resolve({
              successAverage: successCount ? success / successCount : 0,
              failureAverage: failureCount ? failure / failureCount : 0,
              performance: (successCount / requestCount) * 100,
            });
          }
        });
    }
  });
}

module.exports = checkPerformance;
