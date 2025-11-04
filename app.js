const taskinput = document.getElementById("taskinput");
const btn = document.getElementById("btn");
const tasklist = document.getElementById("tasklist");

btn.addEventListener("click", () => {
    const taskText = taskinput.value.trim();

    if (taskText === "") {
        alert("Your task is empty.");
        return;
    }

    const newTask = document.createElement("li");
    newTask.textContent = taskText;

    const removebtn = document.createElement("button");
    removebtn.textContent = "Remove";
    removebtn.classList.add("remove-btn");

    newTask.appendChild(removebtn);
    tasklist.appendChild(newTask);

    taskinput.value = "";

    tasklist.addEventListener("click", (event) => {
        const target = event.target;

        if (target.tagName === "LI") {
            target.classList.toggle("completed");
        }
        if (target.classList.contains("remove-btn")) {
            target.parentElement.remove();
        }
    });
});
