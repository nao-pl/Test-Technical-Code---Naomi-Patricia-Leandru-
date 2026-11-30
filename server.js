const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000

app.use(express.json());

app.post("/api/generate", (req, res) => {
    const {number, type} = req.body;

    console.log("Received", number, type);

    res.json({
        success: true,
        result: [1, 3, 5, 7, 9]
    });
});

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () =>{
    console.log('Server running at http://localhost:$(PORT)');
})

function validateNumber(number){
    return(
        typeof number === "number" && Number.isSafeInteger(number) && number >= 0
    );
}

function generateTriangle(number){
    const digits = String(number);
    const result = [];

    for(let i = 1; i <= digits.length; i++){
        result.push(
            digits.slice(0, i) + "0".repeat(i - 1)
        );
    }
    return result;
}

function generateOddNumber(number){
    const result = [];

    for(let i = 1; i <= number; i += 2){
        result.push(1);
    }
    return result;
}

function generatePrimeNumber(number){
    const result = [];

    for(let i = 2; i <= number; i ++){
        let isPrime = true;

        for(let j = 2; j <= Math.sqrt(i); j++){
            if(i % j === 0){
                isPrime = false;
                break;
            }
        }
        if(isPrime){
            result.push(i);
        }
    }
    return result;
}

app.post("/api/generate", (req, res) => {
    const {number, type} = req.body;

    if(!validateNumber(number)){
        return res.status(400).json({
            success: false,
            message: "Please enter a valid number"
        });
    }
    let result;

    switch(type){
        case "segitiga":
            result = generateTriangle(number);
            break;
        case "ganjil":
            result = generateOddNumber(number);
            break;
        case "prima":
            result = generatePrimeNumber(number);
            break;

        default:
            return res.status(400).json({
                success: false,
                message: "Invalid Operation"
            });
    }

    res.json({
        success: true,
        result: result
    });
});
