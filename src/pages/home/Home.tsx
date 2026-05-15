import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="bg-[#dcffff] flex justify-center min-h-[80vh]">

      <div className="container grid grid-cols-2 text-[#5086c1] px-8">

        <div className="flex flex-col gap-5 items-center justify-center">

          <h2 className="text-5xl font-bold text-center">
            Seja Bem-Vindo!
          </h2>

          <p className="text-lg text-center text-[#6a9eda] max-w-md">
            A Farmácia OLR conecta inovação, cuidado e praticidade para sua saúde.
          </p>

          <Link
            to="/categorias"
            className="bg-[#5086c1]
            hover:bg-[#6a9eda]
            text-white rounded-2xl px-6 py-3
            font-semibold duration-200 shadow-lg"
          >
            Conhecer Categorias
          </Link>

        </div>

        <div className="flex justify-center items-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3304/3304567.png"
            alt="Médica"
            className="w-2/3"
          />

        </div>

      </div>

    </div>
  )
}

export default Home