import React from "react";
import * as Icons from "@phosphor-icons/react";
import { Link } from "react-router-dom";

// 1. Define the Shape of your Data
interface SidebarNavItem {
  name: string;
  // This ensures 'icon' must be a valid key in the Icons object
  icon: keyof typeof Icons;
  path: string;
  active?: boolean;
}

interface SidebarGroup {
  group: string;
  items: SidebarNavItem[];
}

const SIDEBAR_DATA: SidebarGroup[] = [
  {
    group: "MY PROJECTS",
    items: [
      { name: "Agents", icon: "Robot", path: "/agents" },
      { name: "AI Models", icon: "Brain", path: "/models" },
      { name: "Library", icon: "Books", path: "/library" },
    ],
  },
  {
    group: "ORCHESTRATOR",
    items: [
      { name: "Published", icon: "CloudArrowUp", path: "/published" },
      { name: "Machines", icon: "Desktop", path: "/machines" },
      {
        name: "Knowledge Base",
        icon: "BookOpen",
        path: "/knowledgebase",
        active: true,
      },
      { name: "Key Store", icon: "Key", path: "/keys" },
    ],
  },
];

// 2. Type the SidebarItem Props
interface SidebarItemProps {
  item: SidebarNavItem;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ item }) => {
  // Cast the icon to the specific Icon type from the library
  const IconComponent = (Icons[item.icon] as Icons.Icon) || Icons.Circle;

  const activeStyles =
    "bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600 font-medium";
  const idleStyles =
    "text-gray-500 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent";

  return (
    <Link to={item.path}
      className={`flex items-center gap-3 px-6 py-2.5 cursor-pointer transition-all ${
        item.active ? activeStyles : idleStyles
      }`}
    >
      <IconComponent size={20} weight={item.active ? "fill" : "regular"} />
      <div className="text-sm">
        {item.name}
      </div>
    </Link>
  );
};

// 3. The Main Sidebar Component
const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col py-6 overflow-y-auto">
      {SIDEBAR_DATA.map((section, idx) => (
        <div key={idx} className="mb-6">
          <h3 className="px-6 mb-2 text-[11px] font-bold text-gray-400 tracking-wider uppercase">
            {section.group}
          </h3>

          <div className="flex flex-col">
            {section.items.map((item, itemIdx) => (
              <SidebarItem key={itemIdx} item={item} />
            ))}
          </div>
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
