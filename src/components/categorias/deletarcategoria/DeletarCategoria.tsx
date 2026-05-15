import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"

import type Categoria from "../../../models/Categoria"
import { consultar, deletar } from "../../../services/Service"

function DeletarCategoria() {

    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    const [categoria, setCategoria] = useState<Categoria>({
        id: 0,
        nome: '',
        descricao: ''
    })

    async function buscarCategoriaPorId(id: string) {
        await consultar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarCategoriaPorId(id)
        }
    }, [id])

    async function deletarCategoria() {

        try {

            await deletar(`/categorias/${id}`)

            toast.success('Categoria apagada com sucesso!')

            navigate('/categorias')

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {

            toast.error('Erro ao deletar categoria!')

        }
    }

    return (
        <div className="bg-white min-h-[80vh] flex justify-center items-center py-12">

            <div className="container flex flex-col items-center px-4">

                <h1 className="text-4xl font-bold text-center text-[#5086c1] mb-4">
                    Deletar Categoria
                </h1>

                <p className="text-lg text-center text-slate-700 font-semibold mb-8">
                    Você tem certeza que deseja apagar essa categoria?
                </p>

                <div className="bg-white border-2 border-[#84b6f4] rounded-2xl shadow-md p-8 w-full max-w-xl">

                    <h2 className="text-2xl font-bold text-[#5086c1]">
                        {categoria.nome}
                    </h2>

                    <p className="text-lg text-slate-600 mt-2">
                        {categoria.descricao}
                    </p>

                    <div className="flex justify-center gap-4 mt-8">

                        <button
                            onClick={() => navigate('/categorias')}
                            className="bg-slate-500 hover:bg-slate-600 text-white font-bold py-2 px-6 rounded-lg duration-200"
                        >
                            Cancelar
                        </button>

                        <button
                            onClick={deletarCategoria}
                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg duration-200"
                        >
                            Confirmar
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default DeletarCategoria