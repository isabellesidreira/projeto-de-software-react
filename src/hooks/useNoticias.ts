
import React, { useState } from "react";
import { useNavigate } from "react-router";
import type Noticias from "../interfaces/Noticias";

export function useNoticias() {

    const [titulo, setTitulo] = useState("");
    const [conteudo, setConteudo] = useState("");
    const [data, setData] = useState("");
    const [mensagem, setMensagem] = useState("");

    const navigate = useNavigate();

    function cadNoticias(evento: React.FormEvent<HTMLFormElement>) {

        evento.preventDefault();

        const noticia: Noticias = {
            id: crypto.randomUUID(),
            titulo,
            conteudo,
            data
        };

        const listaNoticias = buscarNoticias();

        listaNoticias.push(noticia);

        localStorage.setItem(
            "listaNoticias",
            JSON.stringify(listaNoticias)
        );

        setMensagem("Notícia cadastrada com sucesso!");

        setTimeout(() => {
            limparCampos();
        }, 1000);

    } // cadNoticias

    function limparCampos() {

        setTitulo("");
        setConteudo("");
        setData("");

    } // limparCampos

    function buscarNoticias(): Noticias[] {

        const listaNoticias: Noticias[] = JSON.parse(
            localStorage.getItem("listaNoticias") || "[]"
        );

        return listaNoticias;

    } // buscarNoticias

    function excluirNoticias(id: string) {

        const listaNoticias = buscarNoticias();

        const novaLista = listaNoticias.filter((noticia) => {
            return noticia.id != id;
        });

        localStorage.setItem(
            "listaNoticias",
            JSON.stringify(novaLista)
        );

        setMensagem("Notícia excluída com sucesso!");

    } // excluirNoticias

    function alterarNoticias(
        evento: React.FormEvent<HTMLFormElement>,
        id: string
    ) {

        evento.preventDefault();

        const listaNoticias = buscarNoticias();

        const novaLista = listaNoticias.map((noticia) => {

            if (noticia.id == id) {

                return {
                    id,
                    titulo,
                    conteudo,
                    data
                };

            } // if

            return noticia;

        }); // map

        localStorage.setItem(
            "listaNoticias",
            JSON.stringify(novaLista)
        );

        setMensagem("Notícia alterada com sucesso!");

        setTimeout(() => {
            navigate("/telaListaNoticias");
        }, 1000);

    } // alterarNoticias

    return {
        titulo,
        setTitulo,
        conteudo,
        setConteudo,
        data,
        setData,
        mensagem,
        setMensagem,
        cadNoticias,
        buscarNoticias,
        excluirNoticias,
        alterarNoticias
    };

} // useNoticias
