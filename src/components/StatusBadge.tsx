interface StatusBadgeProps {
  status: "active" | "pending" | "inactive" | "completed" | "cancelled";
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    active: "badge-green",
    completed: "badge-green",
    pending: "badge-yellow",
    inactive: "badge-red",
    cancelled: "badge-red",
  };

  const dotStyles: Record<string, string> = {
    active: "bg-green-500",
    completed: "bg-green-500",
    pending: "bg-yellow-500",
    inactive: "bg-red-500",
    cancelled: "bg-red-500",
  };

  return (
    <span className={`badge ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotStyles[status]}`}></span>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
