const inputBox = document.getElementById("task");
const listContainer = document.getElementById("task-container");
const filter = document.querySelector(".filter");
const filterButton = document.querySelectorAll("*");
let li = null;

addTask = () => {
  if (inputBox.value == "") {
    alert("Please Enter Something");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    li.dataset.status = "active";
    let span = document.createElement("span");
    span.innerHTML = "&#10008;";
    li.appendChild(span);
    renderTask(li);
    inputBox.value = "";
    saveData();
  }
};
renderTask = (task) => {
  listContainer.appendChild(task);
};

listContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("check");
    if (e.target.dataset.status === "completed") {
      e.target.dataset.status = "active";
    } else {
      e.target.dataset.status = "completed";
    }
    location.reload()
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

filter.addEventListener("click", (e) => {
  if (e.target.id === "all") {
    filterButton.forEach((button) => {
      button.classList.remove("selected");
      e.target.classList.add("selected");
      showData();
    });
  } else if (e.target.id == "active") {
    filterButton.forEach((button) => {
      button.classList.remove("selected");
      e.target.classList.add("selected");
    });
    listContainer.innerHTML = "";
    let data = localStorage.getItem("data");
    let parser = new DOMParser();
    let doc = parser.parseFromString(data, "text/html");
    let retreivedData = doc.querySelectorAll("li");
    retreivedData.forEach((task) => {
      if (task.dataset.status === "active") {
        renderTask(task);
      }
    });
  } else if (e.target.id == "completed") {
    filterButton.forEach((button) => {
      button.classList.remove("selected");
      e.target.classList.add("selected");
    });
    listContainer.innerHTML = "";
    let data = localStorage.getItem("data");
    let parser = new DOMParser();
    let doc = parser.parseFromString(data, "text/html");
    let retreivedData = doc.querySelectorAll("li");
    retreivedData.forEach((task) => {
      if (task.dataset.status === "completed") {
        renderTask(task);
      }
    });
  }
});

saveData = () => {
  localStorage.setItem("data", listContainer.innerHTML);
};
showData = () => {
  listContainer.innerHTML = localStorage.getItem("data");
};
showData();
