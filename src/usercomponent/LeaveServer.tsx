import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Toolbar, Item } from "devextreme-react/data-grid";
import { FaEdit } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import toast, { Toaster } from "react-hot-toast";
import api from "../Api Common Files/commonapi";
import DataGrid, {
  Column,
  Paging,
  Pager,
  Sorting,
  SearchPanel,
} from "devextreme-react/data-grid";
import Button from "devextreme-react/button";

const ReadOnlyInput = React.forwardRef(
  ({ value, onClick, placeholder }, ref) => (
    <input
      ref={ref}
      value={value ?? ""}   // ✅ DatePicker ki value 그대로
      placeholder={placeholder}
      readOnly
      onClick={onClick}
      className="
        w-full px-3 py-2 border rounded-lg
        cursor-pointer bg-white
        focus:outline-none focus:ring-1 focus:ring-pink-400
      "
    />
  )
);

const LeaveRequest = () => {
  const dataGridRef = useRef(null);
  const navigate = useNavigate();

  const [leaveList, setLeaveList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [openSidebar, setOpenSidebar] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [reason, setReason] = useState("");

  /* =======================
     GET LEAVE LIST (API)
  ======================= */
  const fetchLeaveList = async () => {
    try {
      setLoading(true);

      const response = await api.get("/leave/list");

      const list =
        response.data?.data ||
        response.data?.leaves ||
        (Array.isArray(response.data) ? response.data : []);

      // 🔥 NORMALIZE DATA FOR GRID
      const mapped = list.map((item, index) => ({
        id: item._id || item.id || index + 1,

        StartDate: item.fromDate
          ? new Date(item.fromDate)
          : item.startDate
            ? new Date(item.startDate)
            : null,

        EndDate: item.toDate
          ? new Date(item.toDate)
          : item.endDate
            ? new Date(item.endDate)
            : null,

        LeaveDays: item.leaveDays || "-",
        LeaveType: item.leaveType || "-",
        HalfType: item.halfType || "-",
        Reason: item.reason || "-",
        Status: item.status || "Pending",
      }));


      setLeaveList(mapped);
    } catch (err) {
      console.error("LEAVE LIST API ERROR:", err);
      setLeaveList([]);
    } finally {
      setLoading(false);
    }
  };
  const handleUpdateLeave = async () => {
    if (!selectedRow?.id) return;

    const newErrors = {};

    if (!(startDate instanceof Date)) {
      newErrors.startDate = "Start date is required";
    }

    if (!(endDate instanceof Date)) {
      newErrors.endDate = "End date is required";
    }

    if (!reason.trim()) {
      newErrors.reason = "Reason for leave is required";
    }

    // ❌ STOP HERE if errors
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // ✅ CLEAR ERRORS
    setErrors({});

    try {
      const payload = {
        reason: reason.trim(),
        startDate: startDate.toISOString().split("T")[0],
        endDate: endDate.toISOString().split("T")[0],
      };

      await api.put(`/leave/update/${selectedRow.id}`, payload);

      toast.success("Leave updated successfully ✅");
      setOpenSidebar(false);
      fetchLeaveList();
    } catch (error) {
      console.error("UPDATE ERROR:", error);
      toast.error("Update failed ❌");
    }
  };



  useEffect(() => {
    fetchLeaveList();
  }, []);
  <Toaster position="top-center" reverseOrder={false} />
  return (
    <>
      <div className="p-6 bg-white min-h-screen relative">
        {/* HEADER */}
        <div className="flex justify-between items-start mb-10">
          <h1 className="text-2xl font-semibold text-gray-800">
            Leave Request
          </h1>

          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center
            rounded-md border border-gray-400
            text-gray-700 text-xl
            hover:bg-gray-100 transition"
          >
            ⮌
          </button>
        </div>

        {/* GRID */}
        <DataGrid
          dataSource={leaveList}
          keyExpr="id"
          ref={dataGridRef}
          className="custom-data-grid w-full"
          rowAlternationEnabled
          loading={loading}
        >
          <Sorting mode="multiple" />
          <SearchPanel visible placeholder="Search..." />

          <Toolbar>
            <Item name="searchPanel" location="after" options={{ width: 300 }} />
          </Toolbar>

          <Paging defaultPageSize={10} />
          <Pager
            visible
            allowedPageSizes={[5, 10, 20, 50]}
            showPageSizeSelector
            showInfo
            showNavigationButtons
          />

          {/* COLUMNS */}
          {/* COLUMNS */}
          <Column
            caption="Sr No"
            width={80}
            alignment="center"
            cellRender={(cell) => {
              const grid = cell.component;
              const pageIndex = grid.pageIndex();
              const pageSize = grid.pageSize();
              const rowIndex = cell.rowIndex;

              return pageIndex * pageSize + rowIndex + 1;
            }}
          />
          <Column
            dataField="StartDate"
            caption="Start Date"
            dataType="date"
            format="dd/MM/yyyy"
            alignment="center"
          />

          <Column
            dataField="EndDate"
            caption="End Date"
            dataType="date"
            format="dd/MM/yyyy"
            alignment="center"
          />

          <Column dataField="LeaveDays" caption="Leave Days" alignment="center" />
          <Column dataField="LeaveType" caption="Leave Type" alignment="center" />
          <Column dataField="HalfType" caption="Half Type" alignment="center" />
          <Column dataField="Reason" caption="Reason" />
          <Column
            dataField="Status"
            caption="Status"
            alignment="center"
            cellRender={(e) => (
              <span className="font-semibold text-green-600">
                {e.value}
              </span>
            )}
          />


          {/* ACTION */}
          <Column
            caption="Action"
            width={200}
            alignment="center"
            cellRender={(e) => (
              <Button
                stylingMode="text"
                onClick={() => {
                  setSelectedRow(e.data);
                  setStartDate(e.data.StartDate ? new Date(e.data.StartDate) : null);
                  setEndDate(e.data.EndDate ? new Date(e.data.EndDate) : null);
                  setReason(e.data.Reason || "");
                  setOpenSidebar(true);
                }}

              >
                <FaEdit className="text-gray-600 hover:text-black text-lg" />
              </Button>
            )}
          />
        </DataGrid>


        {/* RIGHT SIDEBAR */}
        {openSidebar && (
          <div className="fixed inset-0 z-50 flex justify-end">

            {/* BACKDROP */}
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setOpenSidebar(false)}
            />

            {/* SIDEBAR */}
            <div className="relative w-[480px] h-full bg-white shadow-xl flex flex-col">

              {/* HEADER */}
              <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-800">
                  Edit Leave
                </h2>
                <button
                  onClick={() => setOpenSidebar(false)}
                  className="text-xl text-gray-500 hover:text-black"
                >
                  ✕
                </button>
              </div>

              {/* BODY */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-sm">

                {/* DATES */}
                <div className="grid grid-cols-2 gap-3">
                  {/* START DATE */}
                  <div>
                    <label className="block mb-1 font-medium">Start Date</label>
                    <DatePicker
                      selected={startDate instanceof Date ? startDate : null}
                      onChange={(date) => {
                        setStartDate(date);
                        setErrors((prev) => ({ ...prev, startDate: "" }));
                      }}
                      dateFormat="dd/MM/yyyy"
                      customInput={<ReadOnlyInput placeholder="dd / mm / yyyy" />}
                    />

                    {errors.startDate && (
                      <p className="text-xs text-red-500 mt-1">{errors.startDate}</p>
                    )}

                  </div>

                  {/* END DATE */}
                  <div>
                    <label className="block mb-1 font-medium">End Date</label>
                    <DatePicker
                      selected={endDate instanceof Date ? endDate : null}
                      onChange={(date) => {
                        setEndDate(date);
                        setErrors((prev) => ({ ...prev, endDate: "" }));
                      }}
                      minDate={startDate}
                      dateFormat="dd/MM/yyyy"
                      customInput={<ReadOnlyInput placeholder="dd / mm / yyyy" />}
                    />

                    {errors.endDate && (
                      <p className="text-xs text-red-500 mt-1">{errors.endDate}</p>
                    )}

                  </div>
                </div>
                {/* REASON */}
                <div>
                  <label className="block mb-1 font-medium">
                    Reason for Leave
                  </label>
                  <textarea
                    rows={5}
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                      if (e.target.value.trim()) {
                        setErrors((prev) => ({ ...prev, reason: "" }));
                      }
                    }}
                    className={`w-full border rounded px-3 py-2 resize-none min-h-[120px]
    ${errors.reason ? "border-red-500" : "border-gray-300"}
    focus:outline-none focus:ring-1 focus:ring-pink-400`}
                  />

                  {errors.reason && (
                    <p className="text-xs text-red-500 mt-1">{errors.reason}</p>
                  )}

                </div>
              </div>

              {/* FOOTER */}
              <div className="px-6 py-4 border-t flex justify-end gap-3 bg-white">
                <button
                  onClick={handleUpdateLeave}
                  className="
    px-6 py-2 text-white font-semibold rounded-lg
    bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
    hover:opacity-90
  "
                >
                  Update
                </button>

                <button
                  onClick={() => setOpenSidebar(false)}
                  className="
            px-5 py-2 rounded-lg
            bg-gray-100 border border-gray-300
            text-gray-700 hover:bg-gray-200
          "
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>

  );
};

export default LeaveRequest;
