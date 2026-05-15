import type { ChangeEvent } from "react"
import type Categoria from "../../../models/Categoria"
import { atualizar, cadastrar } from "../../../services/Service"

interface FormularioCategoriaProps {
    categoria: Categoria
    setCategoria: React.Dispatch<React.SetStateAction<Categoria>>
}

function FormularioCategoria({
    categoria,
    setCategoria
}: FormularioCategoriaProps) {

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {

        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })

    }

    async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {

        e.preventDefault()

        try {

            if (categoria.id === 0) {

                await cadastrar('/categorias', categoria, setCategoria)

                alert('Categoria cadastrada com sucesso!')

            } else {

                await atualizar(`/categorias/${categoria.id}`, categoria, setCategoria)

                alert('Categoria atualizada com sucesso!')

            }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {

            alert('Erro ao salvar categoria')

        }

        setCategoria({
            id: 0,
            nome: '',
            descricao: ''
        })

        window.location.reload()

    }

    return (
        <div className="flex justify-center items-center w-full my-8">

            <form
                className="flex flex-col w-1/2 gap-4 bg-white p-8 rounded-2xl shadow-md"
                onSubmit={gerarNovaCategoria}
            >

                <h2 className="text-3xl text-center font-bold text-[#5086c1]">

                    {categoria.id !== 0 ? 'Editar Categoria' : 'Cadastrar Categoria'}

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

                    {categoria.id !== 0 ? 'Atualizar' : 'Cadastrar'}

                </button>

            </form>

        </div>
    )
}

export default FormularioCategoria