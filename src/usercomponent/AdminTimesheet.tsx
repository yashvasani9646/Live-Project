import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import api from "../Api Common Files/commonapi";

import DataGrid, {
  Column,
  Sorting,
  Paging,
  Pager,
  SearchPanel,
  GroupPanel,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";
import "react-datepicker/dist/react-datepicker.css";

const Usertimesheet = () => {
  const navigate = useNavigate();
  const gridRef = useRef(null);

  const userId = "66386cc6702e6c328cb27971";

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
 
  /* =====================
     API CALL
  ===================== */
  useEffect(() => {
    const fetchTimesheet = async () => {
      try {
        setLoading(true);

        const res = await api.get("/time/getAllTime", {
          params: {
            startDate,
            endDate,
            userId,
          },
        });

        // ✅ response mapping
        const list = res.data?.time || [];

      const mapped = list.map((item, index) => ({
  id: item._id || index + 1,

  // ✅ DATE startTime se niklegi
  date: item.startTime ? new Date(item.startTime) : null,

  project: item.projectName || "-",

  startTime: item.startTime
    ? new Date(item.startTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "-",

  endTime: item.endTime
    ? new Date(item.endTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "-",

  elapsed: item.elapsedTime || "-",
}));


        setData(mapped);
      } catch (err) {
        console.error("TIMESHEET API ERROR:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTimesheet();
  }, [startDate, endDate]);

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          User Time Sheet
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-3 py-1.5
          border rounded-md text-gray-600 hover:bg-gray-100"
        >
          ← Back
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />
          <span className="text-gray-400">→</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* DATAGRID */}
      <DataGrid
        ref={gridRef}
        dataSource={data}
        showBorders={false}
        rowAlternationEnabled
        hoverStateEnabled
        noDataText={loading ? "Loading..." : "No data"}
      >
        <SearchPanel visible placeholder="Search..." />

        <GroupPanel
          visible
          emptyPanelText="Drag a column header here to group"
        />

        <Sorting mode="multiple" />

        <Paging defaultPageSize={10} />
        <Pager
          visible
          showPageSizeSelector
          allowedPageSizes={[5, 10, 20]}
          showInfo
        />

      <Column
  dataField="date"
  caption="Date"
  dataType="date"
  format="dd/MM/yyyy"
  alignment="center"
/>
        <Column dataField="project" caption="Project Name" />
        <Column dataField="startTime" caption="Start Time" alignment="center" />
        <Column dataField="endTime" caption="End Time" alignment="center" />
        <Column dataField="elapsed" caption="Elapsed Time" alignment="center" />
      </DataGrid>
    </div>
  );
};

export default Usertimesheet;
