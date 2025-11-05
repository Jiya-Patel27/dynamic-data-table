"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { toggleColumn, setData } from "../tableSlice";
import { useState } from "react";
import {
  Box, Button, TextField, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Checkbox, FormControlLabel
} from "@mui/material";
// import Papa from "papaparse";
import { saveAs } from "file-saver";
import * as Papa from "papaparse";


export default function TableManager() {
  const { data, visibleColumns } = useSelector((s: RootState) => s.table);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const filtered = data.filter(row =>
    Object.values(row).some(v => v.toString().toLowerCase().includes(search.toLowerCase()))
  );

  const handleImport = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      //   complete: (res) => dispatch(setData(res.data)),
      complete: (res: { data: any[] }) => dispatch(setData(res.data)),


    });
  };

  const handleExport = () => {
    const csv = Papa.unparse(filtered.map(row => {
      const visible: any = {};
      visibleColumns.forEach(col => visible[col] = row[col]);
      return visible;
    }));
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "data.csv");
  };

  return (
    <Box sx={{ p: 4 }}>
      <h1>Dynamic Data Table</h1>
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <TextField
          label="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="contained" component="label">
          Import CSV
          <input type="file" accept=".csv" hidden onChange={handleImport} />
        </Button>
        <Button variant="outlined" onClick={handleExport}>Export CSV</Button>
      </Box>

      <Box sx={{ mb: 2 }}>
        {["name", "email", "role", "age"].map(col => (
          <FormControlLabel
            key={col}
            control={
              <Checkbox
                checked={visibleColumns.includes(col)}
                onChange={() => dispatch(toggleColumn(col))}
              />
            }
            label={col}
            labelPlacement="start" // This puts the label before the checkbox
            sx={{ mr: 2 }} // Optional: spacing between items
          />
        ))}
      </Box>


      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map(col => <TableCell key={col}>{col.toUpperCase()}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((row, i) => (
              <TableRow key={i}>
                {visibleColumns.map(col => <TableCell key={col}>{row[col]}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
