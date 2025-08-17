const inputButton = document.querySelector(".buttonInput");
const addButton = document.querySelector(".buttonAdd");
const outputValue = document.querySelector("output");
const errorMessage = document.querySelector(".error");
const listContainer = document.querySelector(".list");
const emptyListText = document.querySelector("#list-state");

const validateInput = (userInput) => {
  return !(userInput == "" || userInput.trim().length < 3);
};

const renderList = (parent, list) => {
  parent.innerText = "";
  list.map(({ id, userTask, timeCreation }) => {
    const task = document.createElement("li");
    task.className = "list-item";
    task.innerText = `${userTask}, ${timeCreation}`;
    parent.appendChild(task);
    console.log(task);
  });
  outputValue.innerText = "";
  addButton.setAttribute("disabled", "true");
};

const taskList = [];

inputButton.addEventListener("click", (event) => {
  const userTask = prompt("What is your task? ");
  outputValue.innerText = userTask;
  const isValid = validateInput(userTask);

  if (isValid) {
    errorMessage.style.visibility = "hidden";
    addButton.removeAttribute("disabled");
  } else {
    errorMessage.style.visibility = "visible";
    addButton.setAttribute("disabled", "true");
  }
});

addButton.addEventListener("click", () => {
  const id = Date.now();
  const timeCreation = new Date().toLocaleString("ru-RU");
  const task = { id, userTask: outputValue.innerText, timeCreation };
  taskList.push(task);
  emptyListText.setAttribute("hidden", "true");
  renderList(listContainer, taskList);
});
