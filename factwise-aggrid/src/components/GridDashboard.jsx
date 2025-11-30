import React, { useRef, useMemo, useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";

import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

import { themeQuartz } from "ag-grid-community";


import employeesData from "../data/employees.json";
import { format } from "date-fns";
import "../styles/app.css";

export default function GridDashboard() {
  const gridRef = useRef();

  const [rowData, setRowData] = useState([]);
  const [quickFilter, setQuickFilter] = useState("");
  const [pageSize, setPageSize] = useState(10);

  // Load data
  useEffect(() => {
    setRowData(employeesData.employees || []);
  }, []);

  // Column definitions
  const columnDefs = useMemo(
    () => [
      { field: "id", headerName: "ID", width: 80 },

      { field: "firstName", headerName: "First Name", filter: true },
      { field: "lastName", headerName: "Last Name", filter: true },

      { field: "email", headerName: "Email", flex: 1 },

      { field: "department", headerName: "Department" },
      { field: "position", headerName: "Position", flex: 1 },

      {
        field: "salary",
        headerName: "Salary",
        filter: "agNumberColumnFilter",
        valueFormatter: (p) =>
          p.value ? `$${p.value.toLocaleString()}` : "",
        cellStyle: { textAlign: "right" },
      },

      {
        field: "hireDate",
        headerName: "Hire Date",
        valueFormatter: (p) =>
          p.value ? format(new Date(p.value), "yyyy-MM-dd") : "",
        filter: "agDateColumnFilter",
      },

      { field: "location", headerName: "Location" },

      { field: "performanceRating", headerName: "Rating", width: 120 },

      { field: "projectsCompleted", headerName: "Projects", width: 120 },

      {
        field: "isActive",
        headerName: "Active",
        width: 100,
        cellRenderer: (p) => (p.value ? "Yes" : "No"),
      },

      {
        field: "skills",
        headerName: "Skills",
        flex: 1,
        valueFormatter: (p) =>
          Array.isArray(p.value) ? p.value.join(", ") : "",
      },

      { field: "manager", headerName: "Manager" },
    ],
    []
  );

  // Default column 
  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      floatingFilter: true,
      minWidth: 100,
    }),
    []
  );

  // Grid options 
  const gridOptions = {
    theme: themeQuartz,  
    defaultColDef,
    pagination: true,
    paginationPageSize: pageSize,
    rowSelection: {
      mode: "multiRow",
      enableClickSelection: true,
    },
  };




  // Export
  const exportCSV = () => gridRef.current.api.exportDataAsCsv();

  // Update page size dynamically
  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.setGridOption("paginationPageSize", Number(pageSize));

    }
  }, [pageSize]);

  return (
    <section className="dashboard-container">

      {/* Controls */}
      <div className="controls">
        <div>
          <input
            type="text"
            placeholder="Search..."
            value={quickFilter}
            onChange={(e) => {
              setQuickFilter(e.target.value);
              gridRef.current.api.setQuickFilter(e.target.value);
            }}
            className="quick-search"
          />

          <button onClick={exportCSV} className="btn">Export CSV</button>
        </div>

      </div>

      {/* Grid */}
      <div className="ag-theme-quartz" style={{ height: "600px", width: "100%" }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          gridOptions={gridOptions}
        />
      </div>

    </section>
  );
}
