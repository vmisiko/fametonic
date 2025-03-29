export default function Btn({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <button className={`relative px-8 py-1 text-white text-lg font-bold uppercase bg-[#fc004e] hover:bg-[#d4003f] rounded-md shadow-[2px_2px_10px_#00e7f9] hover:shadow-[6px_8px_25px_#00e7f9] gap-2 transition-all duration-300 w-full ${className}`}>
      {children}
    </button>
  );
}