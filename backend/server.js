const express = require("express");
const cors = require("cors");
const path = require("path");
const { isUndefined } = require("util");

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname)));
app.use("/sounds", express.static(path.join(__dirname, "sounds")));
app.get("/", (req,res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}`));

var addTwoPromises = async function(promise1, promise2) {
    const value1 = await promise1
    const value2 = await promise2
    let result = value1 + value2
    return result
};

function memoize(fn) {
    let cache = {};

    return function(...args) {
     let key = JSON.stringify(args)
     if(!(key in cache)) {
        cache[key] = fn(args)
     }else{
        return cache[key]
     }
    }
}


