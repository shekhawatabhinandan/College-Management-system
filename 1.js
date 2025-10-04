function enterSite() {
  document.getElementById("welcomeBox").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
}

let active = "dashboard";
let students = [
  { id: 1, name: "Anita Sharma", roll: "CS101", course: "B.Tech CS", email: "anita@example.com" },
  { id: 2, name: "Rahul Verma", roll: "IT102", course: "B.Tech IT", email: "rahul@example.com" },
  { id: 3, name: "Sneha Patel", roll: "ME103", course: "B.Tech ME", email: "sneha@example.com" }
];

function setActive(section) {
  active = section;
  render();
}

function render() {
  const main = document.getElementById("mainContent");

  if (active === "dashboard") {
    main.innerHTML = `
      <h2>Dashboard</h2>
      <div class="card-grid">
        <div class="card"><div class="label">Students</div><div class="value">${students.length}</div></div>
        <div class="card"><div class="label">Courses</div><div class="value">12</div></div>
        <div class="card"><div class="label">Attendance</div><div class="value">87%</div></div>
        <div class="card"><div class="label">Messages</div><div class="value">4</div></div>
      </div>`;
  }

  if (active === "students") {
    let rows = students.map((s, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.course}</td>
        <td>${s.email}</td>
        <td>
          <button class="btn btn-secondary" onclick="editStudent(${s.id})">Edit</button>
          <button class="btn btn-danger" onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      </tr>
    `).join("");

    main.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h2>Students</h2>
        <button class="btn btn-primary" onclick="showForm()">Add Student</button>
      </div>
      <table>
        <thead>
          <tr><th>#</th><th>Name</th><th>Roll No</th><th>Course</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div id="formContainer"></div>
    `;
  }

  if (active === "courses") {
    main.innerHTML = `<div class="card">Courses management - coming soon</div>`;
  }
  if (active === "attendance") {
    main.innerHTML = `<div class="card">Attendance module - coming soon</div>`;
  }
  if (active === "settings") {
    main.innerHTML = `<div class="card">Settings</div>`;
  }
}

function showForm(initial = {}) {
  document.getElementById("formContainer").innerHTML = `
    <div class="form-box">
      <input id="name" value="${initial.name || ''}" placeholder="Full Name"/>
      <input id="roll" value="${initial.roll || ''}" placeholder="Roll No"/>
      <input id="course" value="${initial.course || ''}" placeholder="Course"/>
      <input id="email" value="${initial.email || ''}" placeholder="Email"/>
      <button class="btn btn-primary" onclick="saveStudent(${initial.id || null})">Save</button>
      <button class="btn btn-secondary" onclick="render()">Cancel</button>
    </div>
  `;
}

function saveStudent(id) {
  let data = {
    id: id || (students.length ? Math.max(...students.map(s => s.id)) + 1 : 1),
    name: document.getElementById("name").value,
    roll: document.getElementById("roll").value,
    course: document.getElementById("course").value,
    email: document.getElementById("email").value
  };

  if (id) {
    students = students.map(s => s.id === id ? data : s);
  } else {
    students.push(data);
  }
  render();
}

function editStudent(id) {
  const st = students.find(s => s.id === id);
  showForm(st);
}

function deleteStudent(id) {
  if (!confirm("Delete this student?")) return;
  students = students.filter(s => s.id !== id);
  render();
}

document.getElementById("searchInput").addEventListener("input", e => {
  const query = e.target.value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.roll.toLowerCase().includes(query) ||
    s.course.toLowerCase().includes(query)
  );
  const main = document.getElementById("mainContent");
  if (active === "students") {
    let rows = filtered.map((s, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.course}</td>
        <td>${s.email}</td>
        <td>
          <button class="btn btn-secondary" onclick="editStudent(${s.id})">Edit</button>
          <button class="btn btn-danger" onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      </tr>
    `).join("");

    main.innerHTML = `
      <h2>Students</h2>
      <table>
        <thead>
          <tr><th>#</th><th>Name</th><th>Roll No</th><th>Course</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div id="formContainer"></div>
    `;
  }
});

render();
