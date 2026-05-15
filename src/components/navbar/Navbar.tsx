import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="w-full bg-[#5086c1] text-white flex justify-center py-4 shadow-md">

      <div className="container flex justify-between text-lg px-8">

        <Link to="/" className="text-3xl font-bold tracking-wide">
          Farmácia OLR
        </Link>

        <div className="flex gap-6 font-semibold">

          <Link
            to="/"
            className="hover:text-[#dcffff] duration-200 cursor-pointer"
          >
            Home
          </Link>

          <Link
            to="/categorias"
            className="hover:text-[#dcffff] duration-200 cursor-pointer"
          >
            Categorias
          </Link>

        </div>

      </div>

    </div>
  )
}

export default Navbar