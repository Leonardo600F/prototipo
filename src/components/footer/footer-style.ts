import styled from "styled-components";

export const FooterLine = styled.div`
width: 1473px;
height: 1px;
margin-top: 5%;
margin-left: 520px;
box-shadow: 0 0 8px #ff073a, 0 0 16px #ff073a;
background-color: #ff073a;

@media(max-width: 2309px) {
margin-left: 380px;
}

@media(max-width: 1920px) {
margin-left: 216px;
}

@media(max-width: 1779px) {
width: 1212px;
margin-left: 180px;
}

@media(max-width: 819px){
width: 720px;
margin-left: 45px;
}

@media(max-width: 480px){
width: 420px;
margin-left: 30px;
}
`;

export const FooterContainer = styled.div`
display: flex;
height: 400px;
width: 1473px;
margin-left: 520px;
background-color: none;

@media(max-width: 2309px) {
margin-left: 380px;
}

@media(max-width: 1920px) {
margin-left: 220px;
}

@media(max-width: 1779px) {
height: 400px;
width: 1212px;
margin-left: 180px;
}

@media(max-width: 819px) {
width: 720px;
height: 395px;
margin-left: 45px;
}

@media(max-width: 480px) {
width: 420px;
height: fit-content;
margin-left: 30px;
}
`;

export const SocialMediaContainer = styled.div`
width: 491px;   
height: 170px;
margin-top: 100px;
background-color: none;

@media(max-width: 1779px) {
width: 404px;
}

@media(max-width: 819px) {
width: 235px;
}

@media(max-width: 480px) {
width: 100%;
height: fit-content;
margin-top: 0;
}
`;


export const SocialMediaSpan = styled.span`
display: flex;
width: fit-content;
font-size: 22px;
font-weight: 700;
color: #fff;
cursor: default;

@media(max-width: 819px) {
font-size: 18px;
}

@media(max-width: 480px) {
font-size: 20px;
margin-left: 43%;
margin-top: 30px;
margin-bottom: 15px;
}
`;

export const SocialMediaColumn = styled.div`
display: flex;
flex-direction: column;
width: fit-content;
height: fit-content;
margin-top: 20px;
row-gap: 20px;

@media(max-width: 819px) {
margin-top: 15px;
row-gap: 15px;
}

@media(max-width: 480px) {
flex-direction: row;
}
`;

export const GeneralMediaContainer = styled.div`
display: flex;
width: fit-content;
`;

export const SocialMediaIcon = styled.img`
display: flex;
width: 20px;
height: 20px;
cursor: pointer;

@media(max-width: 819px) {
width: 16px;
height: 16px;
}

@media(max-width: 480px) {
width: 25px;
height: 25px;
margin-top: 10px;
}
`;

export const SocialMediaTitle = styled.span`
display: flex;
width: fit-content;
margin-top: -2px;
margin-left: 15px;
font-size: 17px;
font-weight: 600;
color: #fff;
cursor: pointer;

@media(max-width: 819px) {
margin-top: -3px;
font-size: 15px;
}

@media(max-width: 480px) {
margin-top: 10px;
margin-right: 55px;
font-size: 19px;
}
`;

export const InfoContainer = styled.div`
width: 491px;
height: 170px;
margin-top: 100px;
background-color: none;

@media(max-width: 1779px) {
width: 404px;
}

@media(max-width: 819px) {
width: 235px;
}

@media(max-width: 480px) {
width: 50%;
height: 130px;
margin-top: 175px;
margin-left: -100%;
}
`;

export const InfoSpan = styled.span`
display: flex;
width: fit-content;
margin-left: 180px;
font-size: 22px;
font-weight: 700;
color: #fff;
cursor: default;

@media(max-width: 819px) {
margin-left: 0;
font-size: 18px;
}

@media(max-width: 480px) {
font-size: 20px;
}
`;

export const InfoColumn = styled.div`
display: flex;
flex-direction: column;
row-gap: 15px;
width: fit-content;
height: fit-content;
margin-top: 20px;
margin-left: 180px;

span {
display: flex;
height: fit-content;
width: fit-content;
font-weight: 500;
font-size: 18px;
cursor: pointer;
color: #fff;
}

@media(max-width: 819px) {
margin-left: 0;
margin-top: 10px;
row-gap: 12px;

span {
font-size: 15px;
}
}

@media(max-width: 480px) {
margin-left: 0%;
}
`;

export const HelpContainer = styled.div`
width: 491px;
height: 170px;
margin-top: 100px;
background-color: none;

@media(max-width: 1779px) {
width: 404px;
}

@media(max-width: 819px) {
width: 250px;
}

@media(max-width: 480px) {
width: 50%;
height: 130px;
margin-top: 175px;
}
`;

export const HelpSpan = styled.span`
display: flex;
width: fit-content;
margin-left: 360px;
font-size: 22px;
font-weight: 700;
color: #fff;
cursor: default;

@media(max-width: 1779px) {
margin-left: 273px;
}

@media(max-width: 819px) {
margin-left: 149px;
font-size: 18px;
}

@media(max-width: 480px) {
margin-left: 51%;
font-size: 20px;
}
`;

export const HelpColumn = styled.div`
display: flex;
flex-direction: column;
row-gap: 15px;
width: fit-content;
height: fit-content;
margin-top: 20px;
margin-left: 360px;

span {
display: flex;
height: fit-content;
width: fit-content;
font-weight: 500;
font-size: 18px;
cursor: pointer;
color: #fff;

}

@media(max-width: 1779px) {
margin-left: 273px;
}

@media(max-width: 819px) {
margin-left: 149px;
margin-top: 10px;
row-gap: 13px;

span {font-size: 15px;}
}

@media(max-width: 480px) {
margin-left: 51%;
}
`;

export const SecondFooterLine = styled.div`
width: 1473px;
height: 1px;
margin-top: 23%;
margin-left: -100%;
box-shadow: 0 0 8px #ff073a, 0 0 16px #ff073a;
background-color: #ff073a;

@media(max-width: 1779px) {
width: 1212px;
margin-top: 28%;
}

@media(max-width: 819px) {
width: 720px;
margin-top: 48%;
margin-left: -100%;
}

@media(max-width: 480px) {
width: 420px;
margin-top: 83%;
margin-left: -100%;
}
`;

export const LogoContainer = styled.div`
display: flex;
height: fit-content;
margin-left: -100%;   
margin-top: 344px;

@media(max-width: 1779px) {
margin-top: 351px;
}

@media(max-width: 819px) {
margin-top: 360px;
}

@media(max-width: 480px) {
margin-top: 370px;
margin-bottom: 13px;
margin-left: -73%;  
}
`;

export const Logo = styled.span`
font-family: 'Orbitron', sans-serif;
font-size: 40px;
font-weight: 700;
margin-left: 20px;
cursor: pointer;
color: #fff;

@media(max-width: 1779px) {
font-size: 35px;
}

@media(max-width: 819px) {
font-size: 28px;
}
`;

export const CopyrightSpan = styled.span`
display: flex;
height: fit-content;
margin-top: 350px;
margin-left: 10px;
font-size: 18px;
font-weight: 500;
color:#fff;
cursor: default;

@media(max-width: 1779px) {
margin-top: 355px;
font-size: 16px;
}

@media(max-width: 819px) {
margin-top: 365px;
font-size: 14px;
}

@media(max-width: 480px) {
margin-top: 375px;
}
`;