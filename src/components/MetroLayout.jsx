export default function MetroLayout({ metro, children }) {
  return (
    <div className="relative">
      {/* Background Gradient */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${metro.gradient} opacity-5 rounded-xl`}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Metro Color Accent */}
      <div 
        className="absolute top-0 left-0 w-1 h-full rounded-l-xl"
        style={{ backgroundColor: metro.color }}
      />
    </div>
  );
}