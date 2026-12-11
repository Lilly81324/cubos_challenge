console.log("Hello World")
document.getElementById("postForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var formData = new FormData(this);
    const obj = Object.fromEntries(formData);
    console.log(obj);
    const wrapper_obj = {
        entry: obj
    };
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "post",
        headers: {
                "Content-Type": "application/json"
        },
        body: JSON.stringify(wrapper_obj)
        })
        .then((response) => {console.log(response)});
})