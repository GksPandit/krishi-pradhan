export const exportToCSV = (data, columns, filename = "report.csv") => {
  const escapeValue = (value) => {
    let text = String(value ?? "");

    // Prevent spreadsheet formula injection
    if (/^[=+\-@\t\r\n]/.test(text.trimStart()) || /^[\t\r\n]/.test(text)) {
      text = "'" + text;
    }

    return `"${text.replaceAll('"', '""')}"`;
  };

  const headers = columns
    .map((column) => escapeValue(column.label))
    .join(",");

  const rows = data.map((item) =>
    columns
      .map((column) => escapeValue(item[column.key]))
      .join(",")
  );

  const csvContent = [headers, ...rows].join("\r\n");

  const blob = new Blob(["\uFEFF", csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};