
// The function will be called only after the user has stopped typing.

function debounce(fn, delay){
    let timer;
    return function(query) {
        clearTimeout(timer);
        timer = setTimeout(()=>fn(query), delay)
    }
}

function search(query) {
    console.log(`Searching for ` + query);
}

const searchWithDebounce = debounce(search, 1000)

searchWithDebounce("Wh")
searchWithDebounce("Wha")
searchWithDebounce("What ")
searchWithDebounce("What is ")
searchWithDebounce("What is the")

// setTimeout(()=>console.log("Hello"), 1000)
// setInterval(()=>console.log("Hello"), 1000)
// const timer = setInterval(()=>console.log("Hello"), 1000)
// setTimeout(()=>{
//     clearInterval(timer)
// }, 10000)

// const timer = setTimeout(()=>console.log("Hello"), 1000)
// console.log(timer)


