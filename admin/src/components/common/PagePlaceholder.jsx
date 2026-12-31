import { Construction } from "lucide-react";

const PagePlaceholder = ({ title }) => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-4 rounded-full bg-panel p-5">
        <Construction className="size-10 text-primary" />
      </div>

      <h1 className="text-2xl font-bold text-ink">{title}</h1>

      <p className="mt-2 text-sm text-muted">
        This page is currently under development.
      </p>
    </div>
  );
};

export default PagePlaceholder;