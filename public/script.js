async function sendRequest(){
    const input = document.getElementById("numberInput");
    const result = document.getElementById("Result");
    const number = Number(input.value);

    if(input.value.trim() === "" || !Number.isInteger(number) || number < 0){
        result.textContent = "Please enter a valid number";
        return;
    }

    try{
        const response = await fetch("/api/example", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                number: number
            })
        });
        const data = await response.json();
        
        if(!response.ok){
            throw new Error(data.message);
        }
        result.textContent = data.result;
    }catch(error){
        result.textContent = error.message;
    }
}