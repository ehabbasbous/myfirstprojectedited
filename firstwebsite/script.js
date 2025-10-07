// script.js

document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const table = document.querySelector("table");

  if (form && table) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const inputs = form.querySelectorAll("input, select, textarea");
      const newRow = document.createElement("tr");

      // Collect form data
      inputs.forEach((input) => {
        if (
          input.type !== "submit" &&
          input.type !== "radio" &&
          input.value.trim() !== ""
        ) {
          const td = document.createElement("td");
          td.textContent = input.value;
          newRow.appendChild(td);
        }
      });

      // Add new row to the table
      table.querySelector("tbody").appendChild(newRow);

      // Reset form
      form.reset();
      alert("Data added successfully!");
    });
  }
});
