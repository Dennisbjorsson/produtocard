import { useState } from "react";

import {

    CardContainer,
    NomeProduto,
    PrecoProduto,
    BotaoCarrinho,
} from "./styles";

export default  function CardProduto () {
    const [adicionado, setAdicionado] = useState (false);

    return (

        <CardContainer>
            <NomeProduto>Camiseta Azul </NomeProduto>
            <PrecoProduto> R$ 49,90 </PrecoProduto>

            <BotaoCarrinho $adicionado = {adicionado}
             onClick={()=> setAdicionado(!adicionado)}>

                {adicionado ? "Adicionado" : "Adicionar ao carrinho"}
                

            </BotaoCarrinho>



        </CardContainer>
    );

}