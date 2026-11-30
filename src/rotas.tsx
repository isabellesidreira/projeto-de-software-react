
import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./pages/home";
import { sobreOcurso } from "./pages/sobreOCurso";
import Modulos from "./pages/modolos";
import Docentes from "./pages/docentes";
import Contato from "./pages/contato";
import TelaCadastroAdm from "./pages/TelaCadastroAdm";
import { TelaListaAdm } from "./pages/TelaListaAdm";
import TelaCadastroNoticia from "./pages/TelaCadastroNoticias";
import TelaListaNoticias from "./pages/TelaListaNoticias";
import Adm from "./pages/Adm";
import Login from "./pages/Login";
import Relatos from "./pages/Relatos";


const rotas = createBrowserRouter(
    [
        {
            path: "/",
            Component: App,
            children: [
                {
                    index: true,
                    Component: Home
                },
                {
                    path: "/sobreOCurso",
                    Component: sobreOcurso
                },
                {
                    path: "modulos",
                    Component: Modulos
                },
                {
path: "docentes",
Component: Docentes                
},
{
path: "contato",
Component: Contato
},
{
    path: "telaCadastroAdm",
    Component: TelaCadastroAdm
},
{
    path: "telaListaAdm",
    Component: TelaListaAdm
},
{
    path: "telaCadastroNoticias",
    Component: TelaCadastroNoticia
},
{
    path: "telaListaNoticias",
    Component: TelaListaNoticias
},
{
    path: "adm",
    Component: Adm
},
{
    path: "login",
    Component: Login
},
{
    path: "Relatos",
    Component: Relatos
}
            ]
       }
    ]
);

export default rotas;
