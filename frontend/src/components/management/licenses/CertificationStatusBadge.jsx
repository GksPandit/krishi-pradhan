const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Renewing: "bg-amber-100 text-amber-700",
  Certified: "bg-lime-100 text-lime-800",
  Expired: "bg-red-100 text-red-700",
  Pending: "bg-blue-100 text-blue-700",
};

const CertificationStatusBadge = ({ status }) => {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-1 text-[10px] font-semibold uppercase ${statusStyles[status] || "bg-gray-100 text-gray-600"}`}>
      <span className="size-1.5 rounded-full bg-current" />

      {status}
    </span>
  );
};

export default CertificationStatusBadge;