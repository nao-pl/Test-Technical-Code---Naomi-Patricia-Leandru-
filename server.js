const express = required("express");
const path = required("path");

const app = express();
const PORT = 3000

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.post("/api/example", (req, res) => {
    const { number } = req.body;
    
    if(number === underfined || typeof number !== "number" || !Number.isInteger(number) || number < 0){
        return res.status(400).json({
            success: false,
            message: "Please enter a valid number"
        });
    }
    res.json({
        success: true,
        result: 'You entered $(number)'
    });
});

app.listen(PORT, () => {
    console.log('Server running at http://localhost:$(PORT');
});