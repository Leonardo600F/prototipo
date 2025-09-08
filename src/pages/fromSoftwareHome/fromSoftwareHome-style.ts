import styled from "styled-components";

export const Container = styled.div`
height: fit-content;
width: 1510px;
margin-top: 140px;
margin-left: 495px;

@media(max-width: 2309px) {
margin-left: 380px;
}

@media(max-width: 1920px) {
margin-left: 200px;
}

@media(max-width: 1779px) {
margin-left: 152px;
width: 1255px;
}

@media(max-width: 819px) {
width: 720px;
margin: 90px auto 0 auto;
}

@media(max-width: 480px) {
width: 445px;
margin-top: 40px;
}
`;

export const GamesTitle = styled.h1`
display: flex;
height: fit-content;
width: fit-content;
margin-left: 25px;
font-size: 35px;
color: #fff;
cursor: default;

@media(max-width: 1779px) {
font-size: 25px;
}

@media(max-width: 819px) {
margin-left: 10px;
font-size: 23px;
}

@media(max-width: 480px) {
width: 60%;
margin-left: 0px;
font-size: 19px;
}
`;

export const SubGamesTitle = styled.h2`
display: flex;
height: fit-content;
width: fit-content;
margin-left: 25px;
font-size: 20px;
color: #fff;
cursor: default;

@media(max-width: 1779px) {
font-size: 15px;
}

@media(max-width: 819px) {
margin-left: 10px;
font-size: 13px;
}

@media(max-width: 480px) {
width: 59%;
margin-left: 0px;
margin-top: -8px;
font-size: 12px;
}
`;

export const SeeMoreButton = styled.div`
display: flex;
height: 30px;
width: 100px;
margin: -100px 0 75px 91%;
border: 2px solid;
border-radius: 10px;
border-color: #fff;
background-color: none;

@media(max-width: 1779px) {
margin: -75px 0 79px 90%;
}

@media(max-width: 819px) {
height: 25px;
width: 70px;
margin: -70px 0 79px 87%;
}

@media(max-width: 480px) {
margin: -40px 0 35px 82%;
}

&:hover {
 box-shadow: 0px 0px 20px rgb(26, 211, 211);
background-color: #fff;
cursor: pointer;
}

span {
width: 100%;
padding-left: 21px;
padding-top: 5px;
font-size: 14px;
border-radius: 10px;
font-weight: bold;
color: #fff;

&:hover {color: #000;}

@media(max-width: 819px) {
padding-left: 12px;
padding-top: 4px;
font-size: 12px;
}

`;

export const GamesContainer = styled.div`
display: grid;
grid-template-columns: repeat(4, 1fr);
column-gap: 10px;
height: fit-content;
width: fit-content;
margin-left: 20px;

@media(max-width: 1779px) {
column-gap: 3px;
}

@media(max-width: 819px) {
grid-template-columns: repeat(2, 1fr);
row-gap: 15px;
margin-left: 0px;
}

@media(max-width: 480px) {
row-gap: 12px;
}
`;