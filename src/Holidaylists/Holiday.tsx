import React, { useState, useEffect, useCallback, useRef } from "react";
import api from "../Api Common Files/commonapi";
import HolidayForm from "../Holidaylists/Holidayform";
import Button from "devextreme-react/button";
import { FaEdit, FaTrash } from "react-icons/fa";

import DataGrid, {
  Column,
  Sorting,
  Paging,
  Pager,
} from "devextreme-react/data-grid";
import "devextreme/dist/css/dx.light.css";

export default function HolidaySection() {
  const [holidays, setHolidays] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const dataGridRef = useRef(null);

  /* ======================
     FETCH HOLIDAYS
  ====================== */
  const fetchHolidays = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get("/holiday/list", {
        headers: { "Cache-Control": "no-cache" },
      });

      const list =
        response.data?.data ||
        response.data?.holidays ||
        (Array.isArray(response.data) ? response.data : []);

      const mapped = list.flatMap((group, groupIndex) =>
        (group.holidays || []).map((holiday, index) => ({
          id: holiday._id || `${groupIndex}-${index}`,
          name: holiday.name || "-",
          description: holiday.description || "-",
          date: holiday.date ? new Date(holiday.date) : null,
        }))
      );

      setHolidays(mapped);
    } catch (err) {
      console.error("GET HOLIDAY ERROR", err);
      setHolidays([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHolidays();
  }, [fetchHolidays]);

  /* ======================
     DELETE HOLIDAY
  ====================== */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this holiday?")) return;

    try {
      await api.delete(`/holiday/${id}`);
      fetchHolidays();
    } catch (err) {
      console.error("DELETE HOLIDAY ERROR", err);
    }
  };

  return (
    <div className="w-full p-0">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4 px-6 md:px-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Holiday List
        </h1>

        <button
          onClick={() => setOpenForm(true)}
          className="px-5 py-2 text-white rounded-lg
          bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
        >
          Add Holiday
        </button>
      </div>

      <HolidayForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onAdd={fetchHolidays}
      />

      {/* TABLE */}
      <DataGrid
        dataSource={holidays}
        keyExpr="id"
        hoverStateEnabled
        rowAlternationEnabled
        showRowLines
        showColumnLines
        ref={dataGridRef}
        className="custom-data-grid w-full"
        loading={loading}
        noDataText="No Holidays Found"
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

        {/* HOLIDAY NAME */}
        <Column
          dataField="name"
          caption="Holiday Name"
          alignment="center"
        />

        {/* DESCRIPTION */}
        <Column
          dataField="description"
          caption="Description"
          wordWrapEnabled
        />

        {/* DATE */}
        <Column
          dataField="date"
          caption="Date"
          dataType="date"
          format="dd/MM/yyyy"
          alignment="center"
        />

        {/* ACTION */}
        <Column
          caption="Action"
          alignment="center"
          width={150}
          cellRender={(e) => (
            <div className="flex items-center justify-center gap-3">
              <Button stylingMode="text">
                <FaEdit className="text-gray-600 hover:text-black text-lg" />
              </Button>

              <Button
                stylingMode="text"
                onClick={() => handleDelete(e.data.id)}
              >
                <FaTrash className="text-red-500 hover:text-red-700 text-lg" />
              </Button>
            </div>
          )}
        />
      </DataGrid>
    </div>
  );
}
