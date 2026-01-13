
// Only one call will be made in a specified time frame.

function throttle(fn, delay) {
  let inThrottle;
  return function (args) {
    if (!inThrottle) {
      fn(args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, delay);
    }
  };
}

function search(query) {
  console.log(`Searching for ` + query);
}

const searchWithThrottle = throttle(search, 1000);

searchWithThrottle("Wh");
searchWithThrottle("Wha");
searchWithThrottle("What ");
searchWithThrottle("What is ");
searchWithThrottle("What is the");
