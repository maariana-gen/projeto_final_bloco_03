/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:3000'
})

export const consultar = async (
    url: string,
     
    setDados: Function
) => {

    const resposta = await api.get(url)
    setDados(resposta.data)
}

export const cadastrar = async (
    url: string,
    // eslint-disable-next-line @typescript-eslint/no-wrapper-object-types
    dados: Object,
    setDados: Function
) => {

    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}

export const atualizar = async (
    url: string,
    // eslint-disable-next-line @typescript-eslint/no-wrapper-object-types
    dados: Object,
    setDados: Function
) => {

    const resposta = await api.patch(url, dados)
    setDados(resposta.data)
}

export const deletar = async (
    url: string
) => {

    await api.delete(url)
}