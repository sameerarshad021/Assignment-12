
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name  = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const pass  = document.getElementById('password').value;
    const phone = document.getElementById('phone').value.trim();

    document.getElementById('showName').textContent = name;
    document.getElementById('showEmail').textContent = email;
    document.getElementById('showPassword').textContent = pass ? '••••••••' : '-';
    document.getElementById('showPhone').textContent = phone || '-';

    document.getElementById('result').style.display = 'block';
});



document.querySelector('.read-more-btn').addEventListener('click', function() {
    const full = document.querySelector('.full-description');
    const isVisible = full.classList.toggle('visible');
    this.textContent = isVisible ? 'Show less' : 'Read more';
});



let students = [];

const studentForm = document.getElementById('studentForm');
const studentBody = document.getElementById('studentBody');
const editIndexInput = document.getElementById('editIndex');

function renderStudents() {
    studentBody.innerHTML = '';
    students.forEach((student, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.grade}</td>
            <td class="actions">
                <button class="edit-btn" onclick="editStudent(${i})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${i})">Delete</button>
            </td>
        `;
        studentBody.appendChild(tr);
    });
}

function clearStudentForm() {
    studentForm.reset();
    editIndexInput.value = '';
}

function editStudent(index) {
    const s = students[index];
    document.getElementById('sname').value  = s.name;
    document.getElementById('sroll').value  = s.roll;
    document.getElementById('sgrade').value = s.grade;
    editIndexInput.value = index;
}

function deleteStudent(index) {
    if (confirm('Delete this student?')) {
        students.splice(index, 1);
        renderStudents();
    }
}

studentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const student = {
        name:  document.getElementById('sname').value.trim(),
        roll:  document.getElementById('sroll').value.trim(),
        grade: document.getElementById('sgrade').value
    };

    const editIdx = editIndexInput.value;

    if (editIdx !== '') {
        students[Number(editIdx)] = student;
    } else {
        students.push(student);
    }

    clearStudentForm();
    renderStudents();
});