import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../Api Common Files/commonapi"; // ✅ YOUR API INSTANCE

import DataGrid, {
  Column,
  Sorting,
  Paging,
  Pager,
  Selection,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";

const User = () => {
  const navigate = useNavigate();

  /* =====================
     STATE
  ===================== */
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* =====================
     DROPDOWN OPTIONS (UNCHANGED)
  ===================== */
const dropdownOptions = [
  {
    name: "User Details",
    action: (emp) => navigate(`/user/detail/${emp.id}`),
  },
  {
    name: "Time Sheet",
    action: (emp) => navigate(`/timesheet/${emp.id}`),
  },
  {
    name: "Summary",
    action: () => alert("Summary"),
  },
  {
    name: "Leave For Admin",
    action: (emp) => navigate(`/leaveadmin/${emp.id}`),
  },
  {
    name: "Rate",
    action: () => alert("Rate"),
  },
  {
    name: "Delete",
    action: () => alert("Delete"),
  },
];

  /* =====================
     API CALL (ONLY NEW PART)
  ===================== */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users/getAllUser");

        const list =
          res.data?.data ||
          res.data?.users ||
          (Array.isArray(res.data) ? res.data : []);

        const mappedData = list.map((item, index) => ({
          id: item._id || index + 1,
          srno: index + 1,
          empname: `${item.firstName || ""} ${item.lastName || ""}`.trim(),
          empdetail: item.role || item.email || "N/A",
        }));

        setEmployees(mappedData);
      } catch (err) {
        console.error(err);
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  /* =====================
     ACTION CELL (UNCHANGED)
  ===================== */
  const ActionCell = ({ data }) => {
    const [open, setOpen] = useState(false);

    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex justify-center pointer-events-auto"
      >
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault(); // ⭐ VERY IMPORTANT
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          className="text-xl px-2 cursor-pointer"
        >
          ⋮
        </button>

        {open && (
          <div
            className="fixed w-40 bg-white border rounded shadow-lg z-[99999]"
            style={{ transform: "translateY(28px)" }}
          >
            {dropdownOptions.map((opt, i) => (
              <button
                key={i}
                className="block w-full px-3 py-2 text-left text-sm hover:bg-gray-100"
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  opt.action(data);
                  setOpen(false);
                }}
              >
                {opt.name}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  /* =====================
     UI STATES
  ===================== */
  if (loading) return <p className="p-6">Loading users...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>

      <DataGrid
        dataSource={employees} // ✅ API DATA
        keyExpr="id"
        showBorders={false}
        hoverStateEnabled
        rowAlternationEnabled
        onCellClick={(e) => {
          if (e.column?.caption === "Action") {
            e.event?.stopPropagation();
          }
        }}
      >
        <Selection mode="none" /> {/* ⭐ IMPORTANT */}

        <Sorting mode="multiple" />

        <Paging defaultPageSize={10} />
        <Pager
          visible
          allowedPageSizes={[5, 10, 20, 50]}
          showPageSizeSelector
          showInfo
          showNavigationButtons
        />

        <Column dataField="srno" caption="Sr No" width={80} alignment="center" />
        <Column
          dataField="empname"
          caption="Employee Name"
          alignment="center"
        />
        <Column
          dataField="empdetail"
          caption="Employee Detail"
          alignment="center"
        />

        <Column
          caption="Action"
          width={100}
          alignment="center"
          allowSorting={false}
          cellRender={(cellData) => (
            <ActionCell data={cellData.data} />
          )}
        />
      </DataGrid>
    </div>
  );
};

export default User;
