import type Categoria from "../../../models/Categoria"
import DeletarCategoria from "../deletarcategoria/DeletarCategoria"

interface CardCategoriasProps {
    categoria: Categoria
    setCategoria: React.Dispatch<React.SetStateAction<Categoria>>
}

function CardCategorias({
    categoria,
    setCategoria
}: CardCategoriasProps) {

    return (
        <div className="border-2 border-[#84b6f4] rounded-2xl overflow-hidden justify-between shadow-md">

            <div className="p-6">

                <h2 className="text-2xl font-bold text-[#5086c1]">
                    {categoria.nome}
                </h2>

                <p className="text-lg text-gray-600 mt-2">
                    {categoria.descricao}
                </p>

                <div className="flex gap-4 justify-end mt-4">

                    <button
                        onClick={() => setCategoria(categoria)}
                        className="bg-yellow-500 hover:bg-yellow-600
                        text-white font-bold py-2 px-4 rounded-lg duration-200"
                    >
                        Editar
                    </button>

                    <DeletarCategoria categoria={categoria} />

                </div>

            </div>

        </div>
    )
}

export default CardCategorias