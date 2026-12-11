console.log("Hello World")
const body = document.getElementById("body");


document.getElementById("getRequest").onclick = () => {
    let data = ""
    fetch("http://localhost:3000/charging-sessions", {
        mode: 'cors',
        method: "get",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(
        (response) => response.json()
    )
    .then((data) => {
        let doc_id = -1;
        for (entry of data.entries) {
            doc_id++;
            const newElement = document.createElement(`entry_${doc_id}`);
            newElement.textContent = entry;
            body.appendChild(newElement);
        }
    });
}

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