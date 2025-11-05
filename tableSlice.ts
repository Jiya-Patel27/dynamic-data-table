import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TableRow {
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: any;
}

interface TableState {
  data: TableRow[];
  visibleColumns: string[];
}

const initialState: TableState = {
  data: [
    { name: "Alice", email: "alice@mail.com", age: 22, role: "Admin" },
    { name: "Bob", email: "bob@mail.com", age: 30, role: "User" },
    { name: "Charlie", email: "charlie@mail.com", age: 28, role: "User" },
    { name: "Diana", email: "diana@mail.com", age: 35, role: "Admin" },
    { name: "Ethan", email: "ethan@mail.com", age: 24, role: "User" },
    { name: "Fiona", email: "fiona@mail.com", age: 29, role: "Moderator" },
    { name: "George", email: "george@mail.com", age: 40, role: "Admin" },
    { name: "Hannah", email: "hannah@mail.com", age: 26, role: "User" },
    { name: "Ian", email: "ian@mail.com", age: 31, role: "Moderator" },
    { name: "Julia", email: "julia@mail.com", age: 27, role: "User" },
    { name: "Kevin", email: "kevin@mail.com", age: 33, role: "Admin" },
    { name: "Laura", email: "laura@mail.com", age: 25, role: "User" },
  ],
  visibleColumns: ["name", "email", "age", "role"],
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    addColumn: (state, action: PayloadAction<string>) => {
      state.visibleColumns.push(action.payload);
    },
    toggleColumn: (state, action: PayloadAction<string>) => {
      const col = action.payload;
      state.visibleColumns = state.visibleColumns.includes(col)
        ? state.visibleColumns.filter(c => c !== col)
        : [...state.visibleColumns, col];
    },
    setData: (state, action: PayloadAction<TableRow[]>) => {
      state.data = action.payload;
    },
  },
});

export const { addColumn, toggleColumn, setData } = tableSlice.actions;
export default tableSlice.reducer;
