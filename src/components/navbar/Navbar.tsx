function Navbar() {
  return (
    <div className="w-full bg-[#5086c1] text-white flex justify-center py-4 shadow-md">

      <div className="container flex justify-between text-lg px-8">

        <h1 className="text-3xl font-bold tracking-wide">
          Farmácia OLR
        </h1>

        <div className="flex gap-6 font-semibold">

          <p className="hover:text-[#dcffff] duration-200 cursor-pointer">
            Home
          </p>

          <p className="hover:text-[#dcffff] duration-200 cursor-pointer">
            Categorias
          </p>

        </div>

      </div>

    </div>
  )
}

export default Navbar