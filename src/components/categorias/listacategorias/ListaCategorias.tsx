import { useEffect, useState } from "react"
import type Categoria from "../../../models/Categoria"
import { consultar } from "../../../services/Service"
import CardCategorias from "../cardcategorias/CardCategorias"

interface ListaCategoriasProps {
    setCategoria: React.Dispatch<React.SetStateAction<Categoria>>
}

function ListaCategorias({ setCategoria }: ListaCategoriasProps) {

    const [categorias, setCategorias] = useState<Categoria[]>([])

    async function buscarCategorias() {
        await consultar('/categorias', setCategorias)
    }

    useEffect(() => {
        buscarCategorias()
    }, [])

    return (
        <>

            <div className="flex justify-center w-full my-8">

                <div className="container flex flex-col mx-4">

                    <h1 className="text-4xl text-center my-8 text-[#5086c1] font-bold">
                        Categorias
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {categorias.map((categoria) => (
                            <CardCategorias
                                key={categoria.id}
                                categoria={categoria}
                                setCategoria={setCategoria}
                            />
                        ))}

                    </div>

                </div>

            </div>

        </>
    )
}

export default ListaCategorias