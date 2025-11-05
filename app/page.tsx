import TableManager from "../components/TableManager";

export default function Page() {
  return <TableManager />;
}



// "use client";

// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "../store";
// import { toggleColumn, setData } from "../tableSlice";
// import { useState } from "react";
// import {
//   Box, Button, TextField, Table, TableBody, TableCell,
//   TableContainer, TableHead, TableRow, Paper, Checkbox
// } from "@mui/material";
// import Papa from "papaparse";
// import { saveAs } from "file-saver";

// export default function Home() {
//   const { data, visibleColumns } = useSelector((s: RootState) => s.table);
//   const dispatch = useDispatch();
//   const [search, setSearch] = useState("");

//   const filtered = data.filter(row =>
//     Object.values(row).some(v => v.toString().toLowerCase().includes(search.toLowerCase()))
//   );

//   const handleImport = (e: any) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     Papa.parse(file, {
//       header: true,
//       complete: (res) => dispatch(setData(res.data)),
//     });
//   };

//   const handleExport = () => {
//     const csv = Papa.unparse(filtered.map(row => {
//       const visible: any = {};
//       visibleColumns.forEach(col => visible[col] = row[col]);
//       return visible;
//     }));
//     const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
//     saveAs(blob, "data.csv");
//   };

//   return (
//     <Box sx={{ p: 4 }}>
//       <h1>Dynamic Data Table</h1>
//       <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
//         <TextField
//           label="Search..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <Button variant="contained" component="label">
//           Import CSV
//           <input type="file" accept=".csv" hidden onChange={handleImport} />
//         </Button>
//         <Button variant="outlined" onClick={handleExport}>Export CSV</Button>
//       </Box>

//       <Box sx={{ mb: 2 }}>
//         {["name", "email", "age", "role"].map(col => (
//           <Checkbox
//             key={col}
//             checked={visibleColumns.includes(col)}
//             onChange={() => dispatch(toggleColumn(col))}
//           />))}
//       </Box>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               {visibleColumns.map(col => <TableCell key={col}>{col.toUpperCase()}</TableCell>)}
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filtered.map((row, i) => (
//               <TableRow key={i}>
//                 {visibleColumns.map(col => <TableCell key={col}>{row[col]}</TableCell>)}
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// }