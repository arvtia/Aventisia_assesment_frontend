import {
  BellIcon,
  CaretDownIcon,
  CommandIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-center">
      <div className="w-full bg-secondary px-4 py-2 flex items-center justify-between text-white shadow-lg">
        {/* Left Section: Logo & Workspace Switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 mr-2">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
              <span className="font-bold text-sm italic">W</span>
            </div>
            <span className="font-semibold tracking-tight text-lg">
              Worcspace
            </span>
          </div>

          <button className="flex items-center gap-2 bg-[#1e1e45] px-3 py-1.5 rounded-lg text-sm hover:bg-[#2a2a5a] transition-colors border border-white/5">
            Worcspace 1
            <CaretDownIcon size={14} weight="bold" className="text-gray-400" />
          </button>
        </div>

        {/* Center Section: Search Bar */}
        <div className="flex-1 max-w-md mx-8 relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon size={18} className="text-white" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-primary border border-white/5 rounded-lg py-2 pl-10 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-white"
          />
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <div className="flex items-center gap-0.5 text-[10px] font-medium text-gray-500 border border-white/10 rounded px-1.5 py-0.5 bg-secondary">
              <CommandIcon size={10} />
              <span>K</span>
            </div>
          </div>
        </div>

        {/* Right Section: Actions & Profile */}
        <div className="flex items-center gap-5">
          <button className="relative text-white hover:text-white transition-colors">
            <BellIcon size={22} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#121232]"></span>
          </button>

          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-9 h-9 bg-indigo-400 rounded-full flex items-center justify-center text-[#121232] font-bold text-xs ring-2 ring-white/10 group-hover:ring-white/30 transition-all">
              GK
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
