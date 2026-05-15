import { Link } from "react-router-dom"
import type Categoria from "../../../models/Categoria"

interface CardCategoriasProps {
    categoria: Categoria
}

function CardCategorias({ categoria }: CardCategoriasProps) {

    return (
        <div className="border-2 border-[#84b6f4] rounded-2xl overflow-hidden shadow-md">

            <div className="p-6">

                <h2 className="text-2xl font-bold text-[#5086c1]">
                    {categoria.nome}
                </h2>

                <p className="text-lg text-gray-600 mt-2">
                    {categoria.descricao}
                </p>

                <div className="flex gap-4 justify-end mt-6">

                    <Link
                        to={`/editarcategoria/${categoria.id}`}
                        className="bg-yellow-500 hover:bg-yellow-600
                        text-white font-bold py-2 px-4 rounded-lg duration-200"
                    >
                        Editar
                    </Link>

                    <Link
                        to={`/deletarcategoria/${categoria.id}`}
                        className="bg-red-500 hover:bg-red-700
                        text-white font-bold py-2 px-4 rounded-lg duration-200"
                    >
                        Deletar
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default CardCategorias