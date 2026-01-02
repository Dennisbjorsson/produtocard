import styled from 'styled-components';

export const CardContainer = styled.div`
width: 260px;
padding: 16px;
border-radius: 8px;
border: 1px solid #ddd;
background-color: #fff;
text-align: center;
box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);

`;


export const NomeProduto = styled.h2`
 font-size:1.rem;
 margin-bottom:8px;
`;

export const PrecoProduto= styled.p`
 font-size: 1rem;
 font-weight: bold;
 margin-bottom: 16px;

`;

export const BotaoCarrinho = styled.button`
 
background-color: ${({$adicionado}) => 
  $adicionado ? "#198754" : "#6c757d"};

width: 100%;
padding: 10px;
border: none;
border-radius: 6px;
color: #fffafaff;
font-weight: 600;
coursor: pointer;

transition: background-color 0.3s ease;

&:hover {

opacity: 0.9;}


`;