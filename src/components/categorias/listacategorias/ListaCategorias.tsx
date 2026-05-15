import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import type Categoria from "../../../models/Categoria"
import { consultar } from "../../../services/Service"
import CardCategorias from "../cardcategorias/CardCategorias"

function ListaCategorias() {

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

                    <div className="flex justify-between items-center my-8">

                        <h1 className="text-4xl text-[#5086c1] font-bold">
                            Categorias
                        </h1>

                        <Link
                            to="/cadastrarcategoria"
                            className="bg-[#5086c1] hover:bg-[#6a9eda]
                            text-white font-bold py-2 px-4 rounded-lg duration-200"
                        >
                            Nova Categoria
                        </Link>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {categorias.map((categoria) => (
                            <CardCategorias
                                key={categoria.id}
                                categoria={categoria}
                            />
                        ))}

                    </div>

                </div>

            </div>

        </>
    )
}

export default ListaCategorias