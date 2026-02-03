import chatIcon from "./images/chat.jpg";
import appsIcon from "./images/apps.png";
import finderIcon from "./images/finder.svg";
import folderIcon from "./images/folder.jpg";

const menuItems = [
  { label: "New chat", icon: "./images/chat.jpg" },
  { label: "Search chats", icon: "./images/finder.svg" },
  { label: "Images", icon: "./images/apps.png" },
  { label: "Apps", icon: "./images/apps.png" },
  { label: "Projects", icon: "./images/folder.jpg" },
];



export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 w-52 h-screen bg-gray-200 border-r border-gray-200 flex flex-col">

      <div className="p-4 font-semibold text-lg">

      </div>

      <nav className="px-4 space-y-2">
        {menuItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100"
          >
            <img
              src={item.icon}
              alt={item.label}
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm">{item.label}</span>
          </div>
        ))}
      </nav>


      <div className="mt-auto p-4 border-t">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm">
            NS
          </div>
          <div>
            <p className="text-sm font-medium">VYNEXA</p>
            <p className="text-xs text-gray-500">Free</p>
          </div>
        </div>
      </div>

    </aside>
  );
}

