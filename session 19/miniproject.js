let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editId = null;

// DOM
const form = document.getElementById("contact-form");
const name = document.getElementById("contact-name");
const phone = document.getElementById("contact-phone");
const email = document.getElementById("contact-email");
const tbody = document.getElementById("contact-tbody");

// lưu
function save() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

// thêm / sửa
form.onsubmit = e => {
  e.preventDefault();

  if (!name.value || !phone.value || !email.value) {
    alert("Không được để trống");
    return;
  }

  if (editId) {
    contacts = contacts.map(c =>
      c.id === editId
        ? { ...c, name: name.value, phone: phone.value, email: email.value }
        : c
    );
    editId = null;
  } else {
    contacts.push({
      id: Date.now(),
      name: name.value,
      phone: phone.value,
      email: email.value
    });
  }

  form.reset();
  save();
  render();
};

// xóa
function deleteContact(id) {
  if (!confirm("Xóa?")) return;

  contacts = contacts.filter(c => c.id !== id);
  save();
  render();
}

// sửa
function editContact(id) {
  const c = contacts.find(x => x.id === id);

  name.value = c.name;
  phone.value = c.phone;
  email.value = c.email;

  editId = id;
}

// render
function render() {
  tbody.innerHTML = "";

  contacts.forEach((c, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td>
          <button onclick="editContact(${c.id})">Sửa</button>
          <button onclick="deleteContact(${c.id})">Xóa</button>
        </td>
      </tr>
    `;
  });
}

// init
render();