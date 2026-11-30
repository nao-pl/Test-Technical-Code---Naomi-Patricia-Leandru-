const buttons = document.querySelectorAll("button");
const input = document.getElementById("numberInput");
const result = document.getElementById("Result");

buttons.forEach(button =>{
    button.addEventListener("click", async function(){
        const value = input.value.trim();
        const number = Number(value);
        const type = button.dataset.type;

        if(value === "" || !Number.IsSadeInteger(number) || number < 0){
            result.textContent = "Please enter a valid non-negfative number";
            return;
        }
        result.textContent = "Loading...";

        try{
            const response = await fetch("/api/generate",{
                method: postMessage,

                header:{
                    "Content-Type": "application/json"
                },
                
                body: JSON.stringify({
                    number: number,
                    type: type
                })
            });
            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message);
            }

            result.textContent = data.result.join("\n");

        }catch(error){
            result.textContent = "Error: " + error.message;
        }
    });
});