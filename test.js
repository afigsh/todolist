document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("input");
  const addButton = document.getElementById("addButton");
  const buttonPlus = document.getElementById("buttonPlus");
  const list = document.getElementById("list");
  const sortButtons = document.getElementById("typeIcon");

  let sortAscending = true;
  list.style.display = "none";

  function appendTask() {
    let text = input.value.trim();
    if (!text) return;

    list.style.display = "block";

    let li = document.createElement("li");
    li.innerHTML = `
      <span>${text}</span>
      <img src="./images/Group 56.svg" class="deleteButton" alt="Delete">
    `;

    let remove = li.querySelector(".deleteButton");

    remove.addEventListener("click", () => {
      li.remove();
      
      if (list.children.length === 0) {
        list.style.display = "none";
      }
    });

    list.appendChild(li);

    input.value = "";
    input.focus();
  }

  addButton.addEventListener("click", appendTask);
  buttonPlus.addEventListener("click", appendTask);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      appendTask();
    }
  });

  function typeTasks() {
    let index = [...list.querySelectorAll("li")];

    index.sort((a, b) => {
      let span1 = a.querySelector("span").innerText.toLowerCase();
      let span2 = b.querySelector("span").innerText.toLowerCase();

      return sortAscending ? span1.localeCompare(span2) : span2.localeCompare(span1);
    });

    index.forEach(li => list.appendChild(li));

    sortAscending = !sortAscending;
  }
  sortButtons.addEventListener("click", (e) => {
    e.preventDefault();
    typeTasks();
  });
});

