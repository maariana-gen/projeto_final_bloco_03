import { useEffect, useState } from "react"
import type { ChangeEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"

import type Categoria from "../../../models/Categoria"
import { atualizar, cadastrar, consultar } from "../../../services/Service"

function FormularioCategoria() {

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

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    }

    async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
        e.preventDefault()

        try {
            if (id !== undefined) {
                await atualizar(`/categorias/${id}`, categoria, setCategoria)
                toast.success('Categoria atualizada com sucesso!')
            } else {
                await cadastrar('/categorias', categoria, setCategoria)
                toast.success('Categoria cadastrada com sucesso!')
            }

            navigate('/categorias')

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            toast.error('Erro ao salvar categoria!')
        }
    }

    return (
        <div className="flex justify-center items-center w-full my-8">

            <form
                className="flex flex-col w-1/2 gap-4 bg-white p-8 rounded-2xl shadow-md"
                onSubmit={gerarNovaCategoria}
            >

                <h2 className="text-3xl text-center font-bold text-[#5086c1]">
                    {id !== undefined ? 'Editar Categoria' : 'Cadastrar Categoria'}
                </h2>

                <div className="flex flex-col gap-2">
                    <label htmlFor="nome">Nome da Categoria</label>

                    <input
                        type="text"
                        placeholder="Digite o nome"
                        name="nome"
                        className="border-2 border-slate-300 rounded p-2"
                        value={categoria.nome}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            atualizarEstado(e)
                        }
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="descricao">Descrição</label>

                    <input
                        type="text"
                        placeholder="Digite a descrição"
                        name="descricao"
                        className="border-2 border-slate-300 rounded p-2"
                        value={categoria.descricao}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            atualizarEstado(e)
                        }
                    />
                </div>

                <button
                    className="rounded text-white bg-[#5086c1]
                    hover:bg-[#6a9eda] py-2 px-6 font-semibold"
                    type="submit"
                >
                    {id !== undefined ? 'Atualizar' : 'Cadastrar'}
                </button>

            </form>

        </div>
    )
}

export default FormularioCategoria