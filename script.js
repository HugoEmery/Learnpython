:root {
    --cor-primaria: #0A192F;
    --cor-secundaria: #64FFDA;
    --cor-terciaria: #CCD6F6;
    --cor-hover: #172A45;
    --cor-destaque: #E6E6FA;

    --fonte-principal: 'Poppins', sans-serif;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: var(--cor-primaria);
    color: var(--cor-terciaria);
    font-family: var(--fonte-principal);
}

.cabecalho {
    padding: 2% 0% 0% 15%;
}

.cabecalho__menu {
    display: flex;
    gap: 80px;
}

.cabecalho__menu__link {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--cor-secundaria);
    text-decoration: none;
    transition: color 0.3s;
}

.cabecalho__menu__link:hover {
    color: var(--cor-destaque);
}

.apresentacao {
    padding: 5% 15%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 80px;
}

.apresentacao__conteudo {
    width: 50%;
    display: flex;
    flex-direction: column;
    gap: 40px;
}

.apresentacao__conteudo__titulo {
    font-size: 2.25rem;
    font-weight: 600;
    color: var(--cor-secundaria);
}

.apresentacao__conteudo__texto {
    font-size: 1.5rem;
    font-weight: 400;
    line-height: 1.5;
}

.apresentacao__links {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    gap: 32px;
}

.apresentacao__links__subtitulo {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--cor-terciaria);
}

.apresentacao__links__navegacao {
    display: flex;
    justify-content: center;
    gap: 16px;
    border: 2px solid var(--cor-secundaria);
    width: 50%;
    text-align: center;
    border-radius: 8px;
    font-size: 1.5rem;
    font-weight: 600;
    padding: 21.5px 0;
    text-decoration: none;
    color: var(--cor-secundaria);
    transition: background-color 0.3s, color 0.3s;
}

.apresentacao__links__navegacao:hover {
    background-color: var(--cor-hover);
    color: var(--cor-destaque);
}

.apresentacao__links__navegacao img {
    width: 24px;
}

.apresentacao__imagem {
    width: 40%;
}

.rodape {
    padding: 24px;
    color: var(--cor-primaria);
    background-color: var(--cor-secundaria);
    text-align: center;
    font-size: 1.5rem;
    font-weight: 400;
}
