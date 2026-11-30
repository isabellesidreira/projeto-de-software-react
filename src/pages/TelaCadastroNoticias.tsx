
import { useLocation } from "react-router";
import MenuAdm from "../components/MenuAdm";
import { useEffect } from "react";
import { useNoticias } from "../hooks/useNoticias";
import type Noticias from "../interfaces/Noticias";

function TelaCadastroNoticia() {

    const {
        mensagem,
        titulo,
        conteudo,
        data,
        setTitulo,
        setConteudo,
        setData,
        cadNoticias,
        alterarNoticias
    } = useNoticias();

    const location = useLocation();

    const noticia = location.state?.noticia as Noticias | undefined;

    useEffect(() => {

        if (noticia) {

            setTitulo(noticia.titulo);
            setConteudo(noticia.conteudo);
            setData(noticia.data);

        }
        else {

            setTitulo("");
            setConteudo("");
            setData("");

        }

    }, [noticia, setTitulo, setConteudo, setData]);

    return (
        <>
            <MenuAdm />

            <h1>
                {
                    noticia
                        ? "Tela de Alteração de Notícia"
                        : "Tela de Cadastro de Notícia"
                }
            </h1>

            <main className="conteudoPrincipal">

                <div id="divMensagem" role="alert">
                    {mensagem}
                </div>

                <form
                    id="formCadNoticia"
                    onSubmit={(evento) => {

                        noticia
                            ? alterarNoticias(evento, noticia.id)
                            : cadNoticias(evento);

                    }}
                >

                    <div>
                        <label htmlFor="txtTitulo">
                            Título da Notícia
                        </label>
                        <br />

                        <input
                            type="text"
                            id="txtTitulo"
                            required
                            value={titulo}
                            onChange={(evento) => {
                                setTitulo(evento.target.value);
                            }}
                        />
                    </div>

                    <div>
                        <label htmlFor="txtConteudo">
                            Conteúdo da Notícia
                        </label>
                        <br />

                        <textarea
                            id="txtConteudo"
                            required
                            value={conteudo}
                            onChange={(evento) => {
                                setConteudo(evento.target.value);
                            }}
                        />
                    </div>

                    <div>
                        <label htmlFor="txtData">
                            Data da Notícia
                        </label>
                        <br />

                        <input
                            type="date"
                            id="txtData"
                            required
                            value={data}
                            onChange={(evento) => {
                                setData(evento.target.value);
                            }}
                        />
                    </div>

                    <div>
                        <button type="submit">
                            {
                                noticia
                                    ? "Alterar"
                                    : "Cadastrar"
                            }
                        </button>
                    </div>

                </form>

            </main>
        </>
    );

} // TelaCadastroNoticia

export default TelaCadastroNoticia;
