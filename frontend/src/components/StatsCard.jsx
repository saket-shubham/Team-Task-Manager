const StatsCard = ({ title, value, subtitle, accent }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-semibold text-slate-900">{value}</h3>
        </div>
        <span className={`rounded-2xl px-3 py-2 text-sm font-semibold ${accent}`}>
          {subtitle}
        </span>
      </div>
    </div>
  );
};

export default StatsCard;
