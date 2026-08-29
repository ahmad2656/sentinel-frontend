import Papa from "papaparse";
import { saveAs } from "file-saver";
import { formatDate } from "./formatDate";

export const exportToCsv = (data, filename = "personnel-export.csv") => {
  if (!data || data.length === 0) {
    return;
  }

  const formattedData = data.map((item) => ({
    "Full Name": item.full_name,
    Age: item.age,
    "Height (cm)": item.height,
    Category: item.category,
    Rank: item.rank,
    Unit: item.unit,
    "Join Date": formatDate(item.join_date),
    Status: item.status,
    "Contact Number": item.contact_number,
  }));

  const csv = Papa.unparse(formattedData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, filename);
};