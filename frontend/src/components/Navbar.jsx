const Navbar = () => {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">

      <h1 className="text-xl font-bold text-blue-600">
        EMS Dashboard
      </h1>

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </div>
  );
};

export default Navbar;