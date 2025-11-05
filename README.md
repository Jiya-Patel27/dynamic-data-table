# 📊 Dynamic Data Table Manager

A **dynamic, interactive, and customizable data table application** built using **Next.js, Redux Toolkit, and Material UI (MUI)**.  
This project demonstrates strong proficiency in **state management**, **UI composition**, and **real-world features** like CSV import/export, inline editing, and column management.

---

## Live Demo : [Dynamic Data Table](https://dynamic-data-table-psi.vercel.app)
---

## 📍 Objective

To build a **Dynamic Data Table Manager** that allows users to:
- Display and manage tabular data interactively.
- Add, hide, or reorder columns.
- Import/export CSV data.
- Search, sort, and paginate efficiently.

---

## 🚀 Project Features

### 🧩 Core Features

#### 1. Table View
- Displays a responsive table with default columns: **Name**, **Email**, **Age**, **Role**
<!-- - 🔀 **Sorting** — Toggle ascending/descending on column headers   -->
- 🔍 **Global Search** — Filter across all fields  
<!-- - 📄 **Pagination** — Client-side pagination (10 rows per page) -->

#### 2. Dynamic Columns
- ⚙️ **Manage Columns Modal**
  <!-- - Add new fields (e.g., Department, Location) -->
  - Show/hide existing columns via checkboxes
  - Changes reflect instantly in the table
- 💾 **Persistence** — Column visibility and layout saved using `localStorage` or `Redux Persist`

#### 3. Import & Export
- 📥 **Import CSV**
  <!-- - Upload CSV files and parse them using [PapaParse](https://www.papaparse.com/)
  - Error validation for incorrect formats -->
- 📤 **Export CSV**
  - Export current visible table view as a `.csv` file
  - Only includes currently visible columns

---
<!-- 
## 🎁 Bonus Features (Optional but Implemented / Appreciated)

- ✏️ **Inline Row Editing**
  - Double-click to edit fields inline
  - Validate inputs (e.g., Age must be a number)
  - “Save All” / “Cancel All” actions

- 🗑️ **Row Actions**
  - Edit and Delete options with confirmation dialogs

- 🌗 **Theme Toggle**
  - Light/Dark mode using MUI theming

- 🧭 **Column Reordering**
  - Drag-and-drop support for rearranging columns

- 📱 **Fully Responsive**
  - Mobile-friendly and adaptive design

--- -->

## 🛠️ Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [Next.js 14](https://nextjs.org/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| State Management | [Redux Toolkit](https://redux-toolkit.js.org/) |
| UI Library | [Material UI (MUI v5+)](https://mui.com/) |
| Form Handling | [React Hook Form](https://react-hook-form.com/) |
| CSV Parsing | [PapaParse](https://www.papaparse.com/) |
| File Export | [FileSaver.js](https://github.com/eligrey/FileSaver.js) / Blob API |
| Persistence | localStorage / Redux Persist |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/dynamic-data-table-manager.git
cd dynamic-data-table-manager
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Run the development server
```bash
npm run dev
```

### 4️⃣ Open in browser
Visit **http://localhost:3000** to view the app.

---

<!-- ## 🧠 Folder Structure

```
├── app/                    # Next.js App Router structure
│   ├── page.tsx            # Main page rendering the table
│   ├── components/         # UI Components
│   ├── store/              # Redux slices and store setup
│   ├── utils/              # CSV parser, helpers, constants
│   ├── styles/             # Global and MUI theme files
│   └── public/             # Static assets
├── package.json
├── tsconfig.json
├── README.md
└── .env.local (if needed)
```

--- -->

## 💡 Key Learnings
- Managing complex UI state using Redux Toolkit.
- Implementing real-time UI updates with dynamic table structures.
- Handling CSV import/export with validation.
- Using Material UI for responsive and accessible design.
- Persisting state between sessions using Redux Persist.

---

<!-- ## 📜 License
This project is licensed under the **MIT License**.  
Feel free to use, modify, and distribute as part of your portfolio or learning projects. -->

---

## 👩‍💻 Author
**Jiya Tushar Patel**  
💼 Frontend Developer | 🌐 Web Enthusiast  
📧 [Email Me](mailto:jiyapatel4892@gmail.com)  
🔗 [LinkedIn](www.linkedin.com/in/jiya-patel-182325303) | [GitHub](https://github.com/Jiya-Patel27)
