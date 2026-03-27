import React, { useState } from "react";
import { useNavigate } from "react-router";
import DataGrid, {
  Column,
  Paging,
  Pager,
  SearchPanel,
  Toolbar,
  Item,
} from "devextreme-react/data-grid";
import DateBox from "devextreme-react/date-box";
import "devextreme/dist/css/dx.light.css";
import api from "../Api Common Files/commonapi";

/* ======================
   HELPERS
====================== */
const formatDate = (date: Date) =>
  date.toISOString().split("T")[0];

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

// ✅ DevExtreme safe date converter
const toDate = (value: any): Date | null => {
  if (!value) return null;
  return value instanceof Date ? value : new Date(value);
};

/* ======================
   COMPONENT
====================== */
const AdminTimeSheet = () => {
  const navigate = useNavigate();

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔹 initially empty
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  /* ======================
     FETCH TIMESHEET
  ====================== */
  const fetchTimeSheet = async (start: Date, end: Date) => {
    try {
      setLoading(true);

      const res = await api.get("/time/get", {
        params: {
          startDate: formatDate(start),
          endDate: formatDate(end),
        },
      });

      const rows = (res?.data?.results || []).map((item: any) => ({
        ...item,
        date: item.startTime?.split("T")[0],
        startTimeFormatted: formatTime(item.startTime),
        endTimeFormatted: formatTime(item.endTime),
      }));

      setData(rows);
    } catch (err) {
      console.error("TIMESHEET FETCH ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ======================
     DATE CHANGE (ONLY LOGIC YOU NEED)
  ====================== */
  const onStartDateChange = (value: any) => {
    const date = toDate(value);
    setStartDate(date);

    if (date && endDate) {
      fetchTimeSheet(date, endDate);
    }
  };

  const onEndDateChange = (value: any) => {
    const date = toDate(value);
    setEndDate(date);

    if (startDate && date) {
      fetchTimeSheet(startDate, date);
    }
  };

  return (
    <div className="p-4 bg-white">
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-2">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center
          rounded-md border border-gray-300
          text-gray-600 hover:bg-gray-100 transition"
        >
          ⮌
        </button>
        <h2 className="text-base font-semibold text-gray-800">
          Yash Vasani
        </h2>
      </div>

      {/* GRID */}
      <div className="relative">
        {/* DATE RANGE */}
        <div
          className="absolute left-1/2 -translate-x-1/2
          top-2 z-10 flex items-center gap-2 bg-white px-2"
        >
          <DateBox
            value={startDate}
            type="date"
            displayFormat="yyyy-MM-dd"
            placeholder="Start Date"
            width={160}
            onValueChanged={(e) => onStartDateChange(e.value)}
          />

          <span className="text-gray-400 text-sm">→</span>

          <DateBox
            value={endDate}
            type="date"
            displayFormat="yyyy-MM-dd"
            placeholder="End Date"
            width={160}
            max={new Date()}
            onValueChanged={(e) => onEndDateChange(e.value)}
          />
        </div>

        <DataGrid
          dataSource={data}
          keyExpr="_id"
          columnAutoWidth
          rowAlternationEnabled
          loading={loading}
          noDataText="Please select start & end date"
        >
          <Toolbar>
            <Item name="searchPanel" />
          </Toolbar>

          <SearchPanel visible width={200} />

          <Paging defaultPageSize={20} />
          <Pager
            showPageSizeSelector
            allowedPageSizes={[20, 50, 100]}
            showInfo
          />

          <Column dataField="date" caption="Date" />
          <Column dataField="projectName" caption="Project Name" />
          <Column dataField="startTimeFormatted" caption="Start Time" />
          <Column dataField="endTimeFormatted" caption="End Time" />
          <Column dataField="elapsedTime" caption="Elapsed Time" />
        </DataGrid>
      </div>
    </div>
  );
};

export default AdminTimeSheet;
