
export default function Navbar() {
  return (
    <nav className="bg-pramaBlue text-pramaWhite px-6 py-3 flex items-center justify-between shadow-base z-navbar">
      <div className="text-lg font-semibold">🎬 Video Management</div>
      <ul className="flex gap-6">
        <li><a className="hover:text-pramaOrange" href="/dashboard">Dashboard</a></li>
        <li><a className="hover:text-pramaGreen" href="/videos">Videos</a></li>
        <li><a className="hover:text-pramaOrange" href="/analytics">Analytics</a></li>
        <li><a className="hover:text-pramaGreen" href="/settings">Settings</a></li>
      </ul>
    </nav>
  );
}
