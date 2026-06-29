// ===============================
// Elements
// ===============================

const modal = document.getElementById("noteModal");
const newNoteBtn = document.getElementById("newNoteBtn");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const titleInput = document.getElementById("noteTitle");
const textInput = document.getElementById("noteText");

const notesGrid = document.querySelector(".notes-grid");
const searchInput = document.querySelector(".top-actions input");

// ===============================
// Load Notes
// ===============================

let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

// ===============================
// Open Modal
// ===============================

newNoteBtn.addEventListener("click", () => {
  titleInput.value = "";
  textInput.value = "";

  modal.style.display = "flex";
});

// ===============================
// Close Modal
// ===============================

cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// ===============================
// Save Note
// ===============================

saveBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const text = textInput.value.trim();

  if (title === "" || text === "") {
    alert("Please fill all fields.");
    return;
  }

  notes.push({
    title,
    text,
  });

  saveNotes();

  displayNotes();

  modal.style.display = "none";
});

// ===============================
// Display Notes
// ===============================

function displayNotes() {
  notesGrid.innerHTML = "";

  document.getElementById("totalNotes").innerText = notes.length;

  notes.forEach((note, index) => {
    const card = document.createElement("div");

    card.className = "card note-card";

    card.innerHTML = `

            <h3>${note.title}</h3>

            <p>${note.text}</p>

            <div class="note-actions">

                <button class="edit-btn" onclick="editNote(${index})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button class="delete-btn" onclick="deleteNote(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;

    notesGrid.appendChild(card);
  });
}

// ===============================
// Save Local Storage
// ===============================

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// ===============================
// Delete Note
// ===============================

function deleteNote(index) {
  notes.splice(index, 1);

  saveNotes();

  displayNotes();
}

// ===============================
// Edit Note
// ===============================

function editNote(index) {
  titleInput.value = notes[index].title;

  textInput.value = notes[index].text;

  notes.splice(index, 1);

  saveNotes();

  displayNotes();

  modal.style.display = "flex";
}

// ===============================
// Search
// ===============================

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  document.querySelectorAll(".note-card").forEach((card) => {
    card.style.display = card.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});
