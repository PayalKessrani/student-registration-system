const studentForm = document.getElementById("studentForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const course = document.getElementById("course");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const courseError = document.getElementById("courseError");

const studentTableBody = document.getElementById("studentTableBody");
const emptyMessage = document.getElementById("emptyMessage");
const studentCount = document.getElementById("studentCount");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

let students = [];
let editIndex = -1;


// Form submission
studentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const student = {
        name: fullName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        course: course.value.trim()
    };

    // Add new student
    if (editIndex === -1) {

        students.push(student);

    } else {

        // Update existing student
        students[editIndex] = student;

        editIndex = -1;

        submitBtn.textContent = "Register Student";
        cancelBtn.classList.add("d-none");
    }

    displayStudents();

    studentForm.reset();
});


// Validate form
function validateForm() {

    let isValid = true;

    clearErrors();

    // Name validation
    if (fullName.value.trim() === "") {

        nameError.textContent = "Full name is required.";
        isValid = false;

    } else if (!/^[A-Za-z ]+$/.test(fullName.value.trim())) {

        nameError.textContent = "Name should contain letters only.";
        isValid = false;
    }


    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {

        emailError.textContent = "Email address is required.";
        isValid = false;

    } else if (!emailPattern.test(email.value.trim())) {

        emailError.textContent = "Enter a valid email address.";
        isValid = false;
    }


    // Phone validation
    const phonePattern = /^03\d{2}-?\d{7}$/;

    if (phone.value.trim() === "") {

        phoneError.textContent = "Phone number is required.";
        isValid = false;

    } else if (!phonePattern.test(phone.value.trim())) {

        phoneError.textContent = "Enter a valid Pakistani phone number.";
        isValid = false;
    }


    // Course validation
    if (course.value.trim() === "") {

        courseError.textContent = "Course name is required.";
        isValid = false;

    } else if (!/^[A-Za-z0-9 &-]+$/.test(course.value.trim())) {

        courseError.textContent = "Enter a valid course name.";
        isValid = false;
    }

    return isValid;
}


// Clear error messages
function clearErrors() {

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    courseError.textContent = "";
}


// Display students in table
function displayStudents() {

    studentTableBody.innerHTML = "";

    if (students.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

        students.forEach(function (student, index) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.course}</td>

                <td>
                    <div class="action-buttons">

                        <button
                            class="edit-btn"
                            onclick="editStudent(${index})"
                        >
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteStudent(${index})"
                        >
                            Delete
                        </button>

                    </div>
                </td>
            `;

            studentTableBody.appendChild(row);
        });
    }

    updateStudentCount();
}


// Delete student
function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}


// Edit student
function editStudent(index) {

    const student = students[index];

    fullName.value = student.name;
    email.value = student.email;
    phone.value = student.phone;
    course.value = student.course;

    editIndex = index;

    submitBtn.textContent = "Update Student";
    cancelBtn.classList.remove("d-none");

    clearErrors();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Cancel editing
cancelBtn.addEventListener("click", function () {

    editIndex = -1;

    studentForm.reset();
    clearErrors();

    submitBtn.textContent = "Register Student";
    cancelBtn.classList.add("d-none");
});


// Update student count
function updateStudentCount() {

    const count = students.length;

    studentCount.textContent =
        count === 1
            ? "1 Student"
            : `${count} Students`;
}


// Initial table display
displayStudents();