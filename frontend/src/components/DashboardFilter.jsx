import { useState } from "react";
import "../css/admin/dashboardFilter.css";

function DashboardFilter({ onChange }) {
  const [type, setType] = useState("month");
  const [value, setValue] = useState("");

  const handleChangeType = (e) => {
    setType(e.target.value);
    setValue("");
    onChange({ type: e.target.value, value: "" });
  };

  const handleChangeValue = (e) => {
    setValue(e.target.value);
    onChange({ type, value: e.target.value });
  };

  return (
    <div className="dashboard-filter">
      <select value={type} onChange={handleChangeType}>
        <option value="week">Theo tuần</option>
        <option value="month">Theo tháng</option>
        <option value="quarter">Theo quý</option>
        <option value="year">Theo năm</option>
      </select>
      {type === "week" && (
        <input type="week" value={value} onChange={handleChangeValue} />
      )}

      {type === "month" && (
        <input type="month" value={value} onChange={handleChangeValue} />
      )}

      {type === "quarter" && (
        <select value={value} onChange={handleChangeValue}>
          <option value="">Chọn quý</option>
          <option value="Q1">Quý 1</option>
          <option value="Q2">Quý 2</option>
          <option value="Q3">Quý 3</option>
          <option value="Q4">Quý 4</option>
        </select>
      )}

      {type === "year" && (
        <input
          type="number"
          placeholder="Nhập năm"
          value={value}
          onChange={handleChangeValue}
        />
      )}
    </div>
  );
}

export default DashboardFilter;
