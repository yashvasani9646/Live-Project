import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import DataGrid, {
  Column,
  Sorting,
  Paging,
  Pager,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";
import api from "../Api Common Files/commonapi";

import Button from "devextreme-react/button";
import { FaEdit } from "react-icons/fa";

export default function Leaveadmin() {
  const { id } = useParams();
  const dataGridRef = useRef(null);

  const [leaveList, setLeaveList] = useState([]);
  const [loading, setLoading] = useState(true);

  /* =======================
     STATUS COLOR  
  ======================= */
  const statusColor = (status) => {
    if (status === "Approved") return "text-green-600";
    if (status === "Rejected") return "text-red-600";
    return "text-yellow-600";
  };

  /* =======================
     FETCH LEAVE LIST (API)
  ======================= */
  useEffect(() => {
    if (!id) return;

    const fetchLeaveList = async () => {
      try {
        const res = await api.get(
          `/leave/get-list-Id?userId=${id}`
        );

        const list = res.data?.data || [];

        const mapped = list.map((item, index) => ({
          id: item._id || index + 1,
          userName: item.userName || "—",
          startDate: item.startDate,
          endDate: item.endDate,
          leaveDays: item.leaveDays,
          leaveType: item.leaveType,
          halfType: item.halfType || "-",
          reason: item.reason || "-",
          status: item.status || "Pending",
        }));

        setLeaveList(mapped);
      } catch (err) {
        console.error("LEAVE ADMIN LIST ERROR:", err);
        setLeaveList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaveList();
  }, [id]);

  return (
    <div className="w-full p-0">
      {/* HEADER */}
      <div className="mb-4 px-6 md:px-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Leave Request
        </h1>
      </div>

      {/* DATA GRID */}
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
        noDataText="No leave records found"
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
            cell.component.pageIndex() *
            cell.component.pageSize() +
            cell.rowIndex +
            1
          }
        />

        <Column dataField="userName" caption="User Name" alignment="center" />
        <Column dataField="startDate" caption="Start Date" dataType="date" alignment="center" />
        <Column dataField="endDate" caption="End Date" dataType="date" alignment="center" />
        <Column dataField="leaveDays" caption="Leave Days" alignment="center" />
        <Column dataField="leaveType" caption="Leave Type" alignment="center" />
        <Column dataField="halfType" caption="Half Type" alignment="center" />
        <Column dataField="reason" caption="Reason" />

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

        <Column
          caption="Action"
          width={260}
          alignment="center"
          cellRender={() => (
            <div className="flex items-center justify-center gap-2">
              <Button stylingMode="text">
                <FaEdit className="text-gray-600 hover:text-black text-lg" />
              </Button>
              <Button text="REJECT" type="danger" disabled />
              <Button text="APPROVED" type="success" disabled />
            </div>
          )}
        />
      </DataGrid>
    </div>
  );
}
