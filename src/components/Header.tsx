export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-10">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900">SUBHASHREE NAYAK</h1>
        <ul className="flex space-x-6">
          <li><a href="#about" className="text-gray-600 hover:text-gray-900">ABOUT</a></li>
          <li><a href="#expertise" className="text-gray-600 hover:text-gray-900">EXPERTISE</a></li>
          <li><a href="#projects" className="text-gray-600 hover:text-gray-900">PROJECTS</a></li>
          <li><a href="#contact" className="text-gray-600 hover:text-gray-900">CONTACT</a></li>
        </ul>
      </nav>
    </header>
  );
}