import styled from "styled-components";

export const Container = styled.div`
width: 520px;
height: fit-content;
margin-top: -542px;
margin-left: 63%;
border-radius: 20px;
background-color: none;

@media(max-width: 1779px) {
width: 420px;
margin-top: -450px;
margin-left: 66%;
}

@media(max-width: 819px) {
width: 749px;
margin-top: 25px;
margin-left: 0%;
}

@media(max-width: 480px) {
width: 448px;
}
`;

export const ProductsContainer = styled.div`
display: grid;
grid-template-columns: repeat(1, 1fr);
height: 100%;
width: 100%;
border-radius: 20px;
row-gap: 37px;

@media(max-width: 819px) {
grid-template-columns: repeat(2, 1fr);
column-gap: 10px;
}
`;