
import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./pages/home";
import { sobreOcurso } from "./pages/sobreOCurso";
import Modulos from "./pages/modolos";
import Docentes from "./pages/docentes";
import { Contato } from "./pages/contato";
import TurmasAnteriores from "./pages/turmas";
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
    path: "turmasAnteriores",
    Component: TurmasAnteriores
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
