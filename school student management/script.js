const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#studentTable tbody");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const studentClass = document.getElementById("class").value.trim();
  const roll = document.getElementById("roll").value.trim();

  if (name === "" || studentClass === "" || roll === "") {
    alert("Please fill all fields!");
    return;
  }

  const newRow = document.createElement("tr");

  newRow.innerHTML = `
    <td>${name}</td>
    <td>${studentClass}</td>
    <td>${roll}</td>
    <td><button class="delete-btn">Delete</button></td>
  `;

  tableBody.appendChild(newRow);

  form.reset();

  // Delete functionality
  newRow.querySelector(".delete-btn").addEventListener("click", () => {
    newRow.remove();
  });
});
