import type Categoria from "../../../models/Categoria"
import { deletar } from "../../../services/Service"

interface DeletarCategoriaProps {
    categoria: Categoria
}

function DeletarCategoria({ categoria }: DeletarCategoriaProps) {

    async function deletarCategoria() {

        await deletar(`/categorias/${categoria.id}`)

        alert('Categoria apagada com sucesso!')

        window.location.reload()

    }

    return (
        <button
            onClick={deletarCategoria}
            className="bg-red-500 hover:bg-red-700
            text-white font-bold py-2 px-4 rounded-lg duration-200"
        >
            Deletar
        </button>
    )
}

export default DeletarCategoria