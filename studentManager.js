let students = [];

// Function to add a student safely
function addStudent(name, id, marks) {
    if (!name || !id || !Array.isArray(marks) || marks.length === 0) {
        console.log("Error: Invalid student data. Skipping this entry.");
        return;
    }

    // Ensure marks are numbers
    for (let i = 0; i < marks.length; i++) {
        if (isNaN(marks[i])) {
            console.log(`Error: Marks must be numbers. Skipping student ${name}`);
            return;
        }
        marks[i] = Number(marks[i]);
    }

    let student = {
        name: name,
        id: id,
        marks: marks
    };
    students.push(student);
}

// Calculate totals and averages
function calculateTotals() {
    for (let student of students) {
        let total = student.marks.reduce((sum, mark) => sum + mark, 0);
        let average = total / student.marks.length;
        student.total = total;
        student.average = average.toFixed(2);
    }
}

// Display all students
function displayStudentsOnPage() {
    const container = document.createElement('div');
    container.style.fontFamily = 'Arial';
    container.style.marginTop = '20px';

    for (let student of students) {
        const studentDiv = document.createElement('div');
        studentDiv.style.marginBottom = '10px';
        studentDiv.innerHTML = `
            <strong>Name:</strong> ${student.name} <br>
            <strong>ID:</strong> ${student.id} <br>
            <strong>Marks:</strong> ${student.marks.join(", ")} <br>
            <strong>Total Marks:</strong> ${student.total} <br>
            <strong>Average Marks:</strong> ${student.average} <br>
            <hr>
        `;
        container.appendChild(studentDiv);
    }

    document.body.appendChild(container);
}


addStudent("Alice", 101, [85, 92, 78]);
addStudent("Bob", 102, [75, 88, 90, 82]);
addStudent("Charlie", 103, [95, 85, 89]);

calculateTotals();
displayStudentsOnPage();