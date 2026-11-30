
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import MenuAdm from "../components/MenuAdm";
import { useNoticias } from "../hooks/useNoticias";
import type Noticias from "../interfaces/Noticias";

function TelaListaNoticias() {

    const {
        buscarNoticias,
        excluirNoticias
    } = useNoticias();

    const [listaNoticias, setListaNoticias] = useState<Noticias[]>([]);

    const navigate = useNavigate();

    useEffect(() => {

        setListaNoticias(buscarNoticias());
    }, []);

    function editarNoticia(noticia: Noticias) {

        navigate("/telaCadastroNoticias", {
            state: {
                noticia
            }
        });

    } // editarNoticia

    function excluirNoticia(id: string) {

        const confirmar = window.confirm(
            "Deseja realmente excluir esta notícia?"
        );

        if (confirmar) {

            excluirNoticias(id);

            setListaNoticias(buscarNoticias());

        } // if

    } // excluirNoticia

    return (
        <>
            <MenuAdm />

            <h1>
                Listagem de Notícias
            </h1>

            <main className="conteudoPrincipal">

                <div id="divMensagem" role="alert">

                    {
                        listaNoticias.length === 0
                            ? "Não existem notícias cadastradas."
                            : `${listaNoticias.length} notícia(s) cadastrada(s).`
                    }

                </div>

                <div>
                    <button
                        type="button"
                        onClick={() => {
                            navigate("/telaCadastroNoticias");
                        }}
                    >
                        Cadastrar Nova Notícia
                    </button>
                </div>

                {
                    listaNoticias.map((noticia) => (

                        <article key={noticia.id}>

                            <h2>
                                {noticia.titulo}
                            </h2>

                            <p>
                                {noticia.conteudo}
                            </p>

                            <p>
                                Data: {noticia.data}
                            </p>

                            <div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        editarNoticia(noticia);
                                    }}
                                >
                                    Alterar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        excluirNoticia(noticia.id);
                                    }}
                                >
                                    Excluir
                                </button>

                            </div>

                            <hr />

                        </article>

                    ))
                }

            </main>
        </>
    );

} // TelaListaNoticias

export default TelaListaNoticias;
