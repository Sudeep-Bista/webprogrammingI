
let studentCount = 0;

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let course = document.getElementById("course").value;
    let gender = document.querySelector('input[name="gender"]:checked').value;

    studentCount++;

    let table = document.getElementById("studentTable");

    let row = table.insertRow();

    row.innerHTML = `
        <td>${studentCount}</td>
        <td>${escapeHTML(name)}</td>
        <td>${escapeHTML(email)}</td>
        <td>${escapeHTML(phone)}</td>
        <td>${escapeHTML(course)}</td>
        <td>${escapeHTML(gender)}</td>
        <td>
            <button class="btn btn-danger btn-sm delete-btn">
                Delete
            </button>
        </td>
    `;

    
    this.reset();

});


document.getElementById("studentTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {
        event.target.closest("tr").remove();

        
        let rows = document.querySelectorAll("#studentTable tr");

        rows.forEach((row, index) => {
            row.cells[0].textContent = index + 1;
        });

        studentCount = rows.length;
    }

});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}
