
const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

studentForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const student = {
        firstname: document.getElementById("firstname").value.trim(),
        lastname: document.getElementById("lastname").value.trim(),
        age: Number(document.getElementById("age").value)
    };

    try {

        const response = await fetch("/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        message.textContent = result.message;
        message.style.color = "green";

        studentForm.reset();

    } catch (error) {

        message.textContent = error.message;
        message.style.color = "red";

    }

});
