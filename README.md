# 📝 Todo App (Vanilla JS)

A clean and minimal Todo Application built using **HTML, CSS, and JavaScript** with features like task management, filtering, dark mode, and local storage persistence.

---

## 🚀 Features

* ✅ Add tasks with priority (Low, Medium, High)
* ✅ Mark tasks as completed (checkbox)
* ✅ Edit tasks using popup (SweetAlert2)
* ✅ Delete tasks
* ✅ Filter tasks:

  * All
  * Completed
  * Pending
* ✅ Dark / Light mode toggle 🌙☀️
* ✅ Data persistence using **LocalStorage**
* ✅ Empty state UI (illustration when no tasks)
* ✅ Responsive & clean UI

---

## 🛠️ Tech Stack

* HTML5
* CSS3 (Custom styling, no framework)
* Vanilla JavaScript (ES6)
* LocalStorage API
* Lucide Icons
* SweetAlert2 (for edit popup)

---

## 📁 Project Structure

```
📦 todo-app
 ┣ 📜 index.html
 ┣ 📜 style.css
 ┣ 📜 script.js
 ┣ 🖼️ searching-task.png
 ┗ 📜 README.md
```

---

## ⚙️ How It Works

### 1. Task Storage

Tasks are stored in **LocalStorage** as an array of objects:

```js
{
  id: number,
  text: string,
  priority: "low" | "medium" | "high",
  completed: boolean
}
```

---

### 2. Rendering Logic

* Tasks are filtered based on selected filter
* Sorted (pending first)
* Dynamically rendered in DOM

---

### 3. Dark Mode

* Uses `.dark-mode` class on `<body>`
* Toggle icon switches between 🌙 and ☀️

---

### 4. Empty State

* If no tasks → illustration + message
* If filter has no results → filtered empty state message

---

## 🧠 Key Functionalities

### ➕ Add Task

* Input + priority select
* Stored in array + localStorage

### ✏️ Edit Task

* Uses SweetAlert2 popup
* Updates task instantly

### 🗑 Delete Task

* Removes task from array + storage

### ✔ Complete Task

* Checkbox toggles completed state

### 🔍 Filter Tasks

* Controlled using dropdown
* State stored in localStorage

---

## 💾 LocalStorage Usage

* Tasks persist even after page reload
* Filter preference is also saved

---

## 🎨 UI Highlights

* Minimalist design
* Smooth interactions
* Priority-based color coding
* Dark mode optimized colors

---

## ▶️ How to Run

1. Clone the repo or download files
2. Open `index.html` in browser

No build tools required ✅

---

## 📌 Future Improvements

* Drag & drop task reordering
* Due dates & reminders
* Search functionality
* Backend integration (Node.js / MongoDB)
* Convert to React / full-stack app

---

## 🙌 Author

Built as a learning project to strengthen:

* DOM manipulation
* State management
* UI/UX thinking
* Clean JavaScript architecture

---

## ⭐ Final Note

This project demonstrates how powerful **Vanilla JavaScript** can be when structured properly — without relying on heavy frameworks.

---
