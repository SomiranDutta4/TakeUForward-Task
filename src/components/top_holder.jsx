function TopHolder() {
  return (
    <div className="w-full flex justify-center relative">
      
      {/* 🔥 Coil strip */}
      <div className="flex gap-[6px] items-center">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="w-[6px] h-[14px] rounded-full"
            style={{
              background:
                "linear-gradient(180deg, #f6d365 0%, #d4a017 40%, #b8860b 60%, #f6d365 100%)",
              boxShadow:
                "inset 0 1px 2px rgba(255,255,255,0.6), 0 1px 2px rgba(0,0,0,0.3)",
            }}
          />
        ))}
      </div>

      {/* 🔥 Hanging notch */}
      <div className="absolute top-[-4px] w-6 h-4 bg-gray-200 rounded-b-full shadow-inner border border-gray-300" />

    </div>
  );
}

export default TopHolder;