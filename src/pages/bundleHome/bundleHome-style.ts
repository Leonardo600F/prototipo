import styled from "styled-components";

export const Container = styled.div`
height: fit-content;
width: 1510px;
margin-top: 90px;
margin-left: 495px;

@media(max-width: 2309px) {
margin-left: 380px;
}

@media(max-width: 1920px) {
margin-left: 200px;
}

@media(max-width: 1779px) {
width: 1238px;
margin-left: 156px;
}

@media(max-width: 819px) {
width: 720px;
margin-left: 35px;
}

@media(max-width: 480px) {
width: 445px;
margin-top: 40px;
margin-left: 0px;
}
`;

export const BundleContainer = styled.div`
height: 300px;
width: 98%;
margin-left: 20px;
border-radius: 15px;


@media(max-width: 1779px) {
height: 285px;
}

@media(max-width: 819px) {
height: 250px;
}

@media(max-width: 480px) {
height: 210px;
}
`;