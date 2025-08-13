const API_URL = "PASTE_WEB_APP_URL_DISINI"; // Ganti dengan URL Web App Google Apps Script kamu

document.addEventListener("DOMContentLoaded", loadData);
document.getElementById("employeeForm").addEventListener("submit", saveEmployee);

function loadData() {
    fetch(`${API_URL}?action=list`)
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById("employeeTable");
            tbody.innerHTML = "";
            data.forEach(emp => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${emp.Nama}</td>
                    <td>${emp.NIK}</td>
                    <td>${emp.Jabatan}</td>
                    <td>${emp.TanggalMasuk}</td>
                    <td>${emp.Gaji}</td>
                    <td><img src="${emp.FotoURL || ''}" alt="Foto"></td>
                    <td>
                        <button onclick="editEmployee('${emp.ID}')">✏️</button>
                        <button onclick="deleteEmployee('${emp.ID}')">🗑️</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        });
}

function saveEmployee(e) {
    e.preventDefault();
    const data = {
        action: document.getElementById("id").value ? "update" : "add",
        id: document.getElementById("id").value,
        nama: document.getElementById("nama").value,
        nik: document.getElementById("nik").value,
        jabatan: document.getElementById("jabatan").value,
        tanggalMasuk: document.getElementById("tanggalMasuk").value,
        gaji: document.getElementById("gaji").value,
        fotoURL: document.getElementById("fotoURL").value
    };
    fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(data)
    }).then(() => {
        loadData();
        document.getElementById("employeeForm").reset();
        document.getElementById("id").value = "";
    });
}

function editEmployee(id) {
    fetch(`${API_URL}?action=list`)
        .then(res => res.json())
        .then(data => {
            const emp = data.find(e => e.ID === id);
            if (emp) {
                document.getElementById("id").value = emp.ID;
                document.getElementById("nama").value = emp.Nama;
                document.getElementById("nik").value = emp.NIK;
                document.getElementById("jabatan").value = emp.Jabatan;
                document.getElementById("tanggalMasuk").value = emp.TanggalMasuk;
                document.getElementById("gaji").value = emp.Gaji;
                document.getElementById("fotoURL").value = emp.FotoURL;
            }
        });
}

function deleteEmployee(id) {
    if (confirm("Yakin ingin menghapus data?")) {
        fetch(API_URL, {
            method: "POST",
            body: JSON.stringify({ action: "delete", id })
        }).then(() => loadData());
    }
}
