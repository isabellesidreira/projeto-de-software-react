import React from "react";

function Contato() {
  return (
    <>
      <header>
        <h1 className="destaque">
          Desenvolvimento de Sistemas
        </h1>
      </header>

      <main id="conteudoPrincipal">
        <h2>Contato</h2>
        <p>Instituto Benjamin Constant (IBC)</p>
        <p>Telefone: (21) 3478-4440</p>
        <p>Endereco: Av. Pasteur, 350 - Urca, Rio de Janeiro - RJ</p>
        
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3673.9211815684625!2d-43.174798925739644!3d-22.95312968952694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sinstituto%20beijamin%20constant!5e0!3m2!1spt-BR!2sbr!4v1782750898610!5m2!1spt-BR!2sbr" 
          width="600" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </main>
    </>
  );
}

export default Contato;
