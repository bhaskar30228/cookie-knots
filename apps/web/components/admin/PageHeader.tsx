"use client";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, actions, icon }: PageHeaderProps) {
  return (
    <div className="bg-white border-b border-[#E8E2D9] w-full">
      <div className="max-w-[1600px] mx-auto px-8 md:px-12 py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {icon && (
            <div className="w-14 h-14 bg-gradient-to-br from-[#D1A084] to-[#C28E72] rounded-2xl flex items-center justify-center text-2xl shadow-md flex-shrink-0">
              {icon}
            </div>
          )}
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#2C362B] tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[#8C7E6A] text-base md:text-lg mt-1 font-medium">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {actions && <div className="flex items-center gap-4">{actions}</div>}
      </div>
    </div>
  );
}