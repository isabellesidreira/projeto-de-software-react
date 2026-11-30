
import { useState } from "react";
import { useNavigate } from "react-router";

function useLogin() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");
    const navigate = useNavigate();

    function realizarLogin(evento: any) {
        evento.preventDefault();

        const administrador = email == "adm@gmail.com" && senha == "123456";

        if (administrador) {
            setMensagem("Login realizado com sucesso!");
            localStorage.setItem("usuarioLogado", "sim");

            setTimeout(() => {
                navigate("/adm");
            }, 1000);
        }
        else {
            setMensagem("E-mail ou Senha incorretos");
        }
    }

    function verificarUsarioLogado() {
        const usuarioLogado = localStorage.getItem("usuarioLogado");

        if (usuarioLogado != "sim") {
            navigate("/login");
        }
    }

    function realizarLogout() {
        localStorage.removeItem("usuarioLogado");
        navigate("/login");
    }

    return ({
        email, setEmail,
        senha, setSenha,
        mensagem, setMensagem,
        realizarLogin,
        verificarUsarioLogado,
        realizarLogout
    });
}

export default useLogin;
