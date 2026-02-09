"use client";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

// components/admin/PageHeader.tsx
export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="bg-white border-b border-[#E8E2D9] w-full">
      {/* px-12 aur py-10 diya hai taaki bada aur saaf dikhe */}
      <div className="max-w-[1600px] mx-auto px-12 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-[#2C362B] tracking-tight">{title}</h1>
          {subtitle && (
            <p className="text-[#8C7E6A] text-lg mt-2 font-medium italic">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-4">{actions}</div>}
      </div>
    </div>
  );
}