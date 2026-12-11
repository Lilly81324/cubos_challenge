console.log("Hello World")
document.getElementById("button1").onclick = () => {
    const test_obj = {
        entry: {
            battery_size: 1000, 
            charge_before: 10,
            charge_after: 60, 
            energy_cost: 5, 
            charging_speed: 50
        }
}
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "post",
        headers: {
                "Content-Type": "application/json"
        },
        body: JSON.stringify(test_obj)
        })
        .then((response) => {console.log(response)});
};