const API = "http://localhost:3001/api/notes";

/* =========================
   GLOBAL STATE
========================= */
let currentEditId = null;

/* -------------------------
   GET ALL NOTES
--------------------------*/
async function fetchNotes() {
    try {
        const res = await fetch(API);
        const result = await res.json();

        if (result.success) {
            renderNotes(result.data);
        }
    } catch (error) {
        console.error("Fetch notes error:", error);
    }
}

/* -------------------------
   ADD NOTE
--------------------------*/
async function addNote() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) return;

    try {
        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content })
        });

        document.getElementById("title").value = "";
        document.getElementById("content").value = "";

        fetchNotes();
    } catch (error) {
        console.error("Add note error:", error);
    }
}

/* -------------------------
   OPEN EDIT MODAL
--------------------------*/
function openEditModal(note) {
    currentEditId = note._id;

    document.getElementById("editTitle").value = note.title;
    document.getElementById("editContent").value = note.content;

    document.getElementById("editModal").classList.remove("hidden");
}

/* -------------------------
   CLOSE MODAL
--------------------------*/
function closeModal() {
    document.getElementById("editModal").classList.add("hidden");

    document.getElementById("editTitle").value = "";
    document.getElementById("editContent").value = "";

    currentEditId = null;
}

/* -------------------------
   SAVE EDIT (PARTIAL UPDATE)
--------------------------*/
async function saveEdit() {
    const title = document.getElementById("editTitle").value.trim();
    const content = document.getElementById("editContent").value.trim();

    const updatedData = {};

    // allow partial updates
    if (title !== "") updatedData.title = title;
    if (content !== "") updatedData.content = content;

    if (!currentEditId) return;

    try {
        await fetch(`${API}/${currentEditId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedData)
        });

        closeModal();
        fetchNotes();
    } catch (error) {
        console.error("Update error:", error);
    }
}

/* -------------------------
   DELETE NOTE
--------------------------*/
async function deleteNote(id) {
    try {
        await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        fetchNotes();
    } catch (error) {
        console.error("Delete error:", error);
    }
}

/* -------------------------
   VIEW NOTE
--------------------------*/
async function viewNote(id) {
    try {
        const res = await fetch(`${API}/${id}`);
        const result = await res.json();

        if (result.success) {
            alert(
                `Title: ${result.data.title}\n\nContent: ${result.data.content}`
            );
        }
    } catch (error) {
        console.error("View note error:", error);
    }
}

/* -------------------------
   RENDER NOTES
--------------------------*/
function renderNotes(notes) {
    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>

            <button onclick="viewNote('${note._id}')">View</button>
            <button onclick='openEditModal(${JSON.stringify(note)})'>Edit</button>
            <button onclick="deleteNote('${note._id}')">Delete</button>
        `;

        container.appendChild(div);
    });
}

/* -------------------------
   INIT
--------------------------*/
fetchNotes();