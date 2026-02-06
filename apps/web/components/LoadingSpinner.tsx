export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFF8F0] to-[#FFFBF7]">
      <div className="relative flex flex-col items-center">
        {/* Outer Glowing Ring */}
        <div className="absolute inset-0 w-20 h-20 -m-2 bg-[#9CAF88] opacity-20 blur-xl rounded-full animate-pulse"></div>
        
        {/* The Spinner */}
        <div className="relative w-16 h-16">
          <div className="w-16 h-16 border-4 border-[#D4896C]/20 border-t-[#D4896C] rounded-full animate-spin"></div>
          
          {/* Inner Decorative "Knot" Circle */}
          <div className="absolute inset-0 m-auto w-8 h-8 border-2 border-dashed border-[#9CAF88] rounded-full animate-[spin_3s_linear_infinite]"></div>
        </div>

        {/* Brand-consistent Text */}
        <p className="mt-6 font-quicksand font-semibold text-[#3A3A3A] tracking-wide animate-pulse">
          {message}
        </p>
        
        {/* Tiny Decorative Element */}
        <div className="mt-2 text-xs text-[#D4896C] font-medium tracking-[0.2em] uppercase">
          Cookie Knots
        </div>
      </div>
    </div>
  );
}