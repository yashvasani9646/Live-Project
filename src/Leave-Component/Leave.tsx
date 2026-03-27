import React, { useCallback, useEffect, useRef, useState } from "react";
import DataGrid, {
  Column,
  Sorting,
  Paging,
  Pager,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";
import api from "../Api Common Files/commonapi";

import LeaveForm from "./Leavefrom";
import Button from "devextreme-react/button";
import { FaEdit } from "react-icons/fa";

export default function LeaveSection() {
  const [leaveList, setLeaveList] = useState([]);
  const [loading, setLoading] = useState(true);

  const dataGridRef = useRef(null);

  /* =======================
     GET LEAVE LIST (API)
  ======================= */
  const fetchLeaveList = useCallback(async () => {
    try {
      const res = await api.get("/leave/list");
      const list = res.data?.data || res.data || [];

      const mapped = list.map((item, index) => ({
        id: item._id || item.id || index + 1,

        // 👤 USER NAME
        userName:
          item.user?.name ||
          item.user?.fullName ||
          item.employee?.name ||
          item.employee?.fullName ||
          item.userName ||
          "—",

        // 📅 DATES
        startDate: item.startDate || item.fromDate || null,
        endDate: item.endDate || item.toDate || null,

        // ⏱ LEAVE INFO
        leaveDays: item.leaveDays || item.totalDays || "-",
        leaveType: item.leaveType || "-",
        halfType: item.halfType || "-",

        // 📝 REASON
        reason: item.reason || "-",

        // ✅ NORMALIZED STATUS
        status: (item.status || "Pending")
          .toString()
          .toLowerCase()
          .replace(/^\w/, (c) => c.toUpperCase()),
      }));

      setLeaveList(mapped);
    } catch (error) {
      console.error("LEAVE LIST API ERROR:", error.response || error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaveList();
  }, [fetchLeaveList]);

  /* =======================
     STATUS UPDATE (OPTIMISTIC)
  ======================= */
  const updateStatus = async (id, status) => {
    // 🔥 UI update immediately
    setLeaveList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    try {
      await api.put(`/leave/update/${id}`, { status });
    } catch (err) {
      console.error("STATUS UPDATE ERROR:", err);
      fetchLeaveList(); // fallback if API fails
    }
  };

  /* =======================
     STATUS COLOR
  ======================= */
  const statusColor = (status) => {
    if (status === "Approved") return "text-green-600";
    if (status === "Rejected") return "text-red-600";
    return "text-yellow-600";
  };

  return (
    <div className="w-full p-0">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4 px-6 md:px-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Leave Request
        </h1>

        <LeaveForm onSuccess={fetchLeaveList} />
      </div>

      {/* TABLE */}
      <DataGrid
        dataSource={leaveList}
        keyExpr="id"
        hoverStateEnabled
        rowAlternationEnabled
        showRowLines
        showColumnLines
        ref={dataGridRef}
        className="custom-data-grid w-full"
        loading={loading}
      >
        <Sorting mode="multiple" />

        <Paging defaultPageSize={10} />
        <Pager
          visible
          allowedPageSizes={[5, 10, 20, 50]}
          showPageSizeSelector
          showInfo
          showNavigationButtons
        />

        {/* SR NO */}
        <Column
          caption="Sr No"
          width={80}
          alignment="center"
          cellRender={(cell) =>
            cell.component.pageIndex() * cell.component.pageSize() +
            cell.rowIndex + 1
          }
        />

        {/* USER NAME */}
        <Column
          dataField="userName"
          caption="User Name"
          alignment="center"
        />

        {/* START DATE */}
        <Column
          dataField="startDate"
          caption="Start Date"
          dataType="date"
          alignment="center"
        />

        {/* END DATE */}
        <Column
          dataField="endDate"
          caption="End Date"
          dataType="date"
          alignment="center"
        />

        {/* LEAVE DAYS */}
        <Column
          dataField="leaveDays"
          caption="Leave Days"
          alignment="center"
        />

        {/* LEAVE TYPE */}
        <Column
          dataField="leaveType"
          caption="Leave Type"
          alignment="center"
        />

        {/* HALF TYPE */}
        <Column
          dataField="halfType"
          caption="Half Type"
          alignment="center"
        />

        {/* REASON */}
        <Column
          dataField="reason"
          caption="Reason"
        />

        {/* STATUS */}
        <Column
          dataField="status"
          caption="Status"
          alignment="center"
          cellRender={(e) => (
            <span className={`font-semibold ${statusColor(e.value)}`}>
              {e.value}
            </span>
          )}
        />

        {/* ACTION */}
        <Column
          caption="Action"
          alignment="center"
          width={260}
          cellRender={(e) => (
            <div className="flex items-center justify-center gap-2">
              <Button stylingMode="text">
                <FaEdit className="text-gray-600 hover:text-black text-lg" />
              </Button>

              <Button
                text="REJECT"
                type="danger"
                disabled={e.data.status === "Rejected"}
                onClick={() =>
                  updateStatus(e.data.id, "Rejected")
                }
              />

              <Button
                text="APPROVED"
                type="success"
                disabled={e.data.status === "Approved"}
                onClick={() =>
                  updateStatus(e.data.id, "Approved")
                }
              />
            </div>
          )}
        />
      </DataGrid>
    </div>
  );
}
