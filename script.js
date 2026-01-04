const button = document.getElementById("enter");
const input = document.getElementById("userinput");
const ul = document.querySelector("ul");

function inputLength() {
    return input.value.trim().length;
}

function createListElement() {
    const div = document.createElement("div");
    const li = document.createElement("li");
    const completeButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    div.classList.add("wrapper");

    li.classList.add("taskClass");
    li.textContent = input.value.trim();

    completeButton.classList.add("completeClass");
    completeButton.textContent = "Complete";

    deleteButton.classList.add("delClass");
    deleteButton.textContent = "Delete";

    div.append(li, completeButton, deleteButton);
    ul.appendChild(div);

    input.value = "";
}

function addListAfterClick() {
    if (inputLength() > 0) {
        createListElement();
    }
}

function addListAfterKeypress(event) {
    if (inputLength() > 0 && event.key === "Enter") {
        createListElement();
    }
}

function handleUlClick(event) {
    const target = event.target;

    if (target.classList.contains("completeClass")) {
        const li = target.previousElementSibling;
        li.classList.toggle("done");
    }

    if (target.classList.contains("delClass")) {
        target.parentElement.remove();
    }
}

ul.addEventListener("click", handleUlClick);
button.addEventListener("click", addListAfterClick);
input.addEventListener("keypress", addListAfterKeypress);
