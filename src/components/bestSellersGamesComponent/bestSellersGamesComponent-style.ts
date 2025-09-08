import styled from "styled-components";

export const Container = styled.div`
display: flex;
max-width: 97%;
width: 730px;
height: 170px;
border-radius: 20px;
transition: 0.3s;

&:hover {
background-color: rgb(250, 38, 38);
}

@media(max-width: 1779px) {
width: 622px;
height: 180px;
}

@media(max-width: 819px) {
width: 365px;
height: 200px;
}

@media(max-width: 480px) {
width: 460px;
}
`;

export const BannerContainer = styled.div`
width: 99%;
height: 96%;
border-radius: 20px;
cursor: pointer;
background: linear-gradient(to right,rgb(170, 14, 14),rgb(130, 14, 14),rgb(110, 14, 14));
`;

export const PositionContainer = styled.div`
display: flex;
width: 30px;
height: 30px;
margin-top: -12px;
margin-left: -12px;
border-radius: 10px;
background-color: #fff;

span {
display: flex;
align-items: center;
justify-content: center;
width: 100%;
font-weight: bold;
}

@media(max-width: 819px) {
width: 23px;
height: 23px;
margin-top: -10px;
margin-left: -5px;
border-radius: 8px;

span {
font-size: 13px;
}
}
`;

export const GameContainer = styled.div`
width: fit-content;
height: fit-content;
border-radius: 10px;
margin-left: 23px;

@media(max-width: 819px) {
margin-left: 20px;
}
`;

export const PlataformContainer = styled.div`
display: flex;
justify-content: center;
width: 200px;
height: 30px;
border-radius: 10px 10px 0 0px;
background: linear-gradient(to right,rgb(95, 0, 0),rgb(100, 9, 9),rgb(110, 11, 11));

span {
display: flex;
align-items: center;
margin-left: 10px;
font-weight: 700;
font-size: 14px;
color: #fff;
}

@media(max-width: 1779px) {
height: 25px;

span {
margin-left: 10px;
font-weight: 600;
font-size: 13px;
}
}

@media(max-width: 819px) {
width: 115px;
height: 20px;

span {display: none;}
}

@media(max-width: 480px) {
width: 140px;

span {
display: flex;
font-weight: 700;
font-size: 11px;
}
}
`;

export const PlataformIcon = styled.img`
display: flex;
width: 15px;
height: 22px;
margin-top: 4px;

@media(max-width: 1779px) {
width: 13px;
height: 20px;
margin-top: 2px;
}

@media(max-width: 819px) {
margin-top: 0px;
}

@media(max-width: 480px) {
width: 13px;
height: 17px;
margin-top: 2px;
}
`;

export const ImageContainer = styled.img`
display: flex;
width: 200px;
height: fit-content;
border-radius: 0px 0px 10px 10px;

@media(max-width: 1779px) {
height: 105px;
}

@media(max-width: 819px) {
width: 115px;
height: 90px;
object-fit: cover;
object-position: 55%;
}

@media(max-width: 480px) {
width: 140px;
object-position: 50%;
}
`;

export const TitleSpan = styled.span`
display: flex;
width: fit-content;
font-size: 16px;
font-weight: 600;
color: #0f0f0f;
margin-top: -116px;
margin-left: 240px;
font-size: 16px;
color: #fff;

@media(max-width: 1779px) {
margin-top: -122px;
margin-left: 238px;
font-size: 14px;
}

@media(max-width: 819px) {
margin-top: -105px;
margin-left: 155px;
font-size: 12px;
}

@media(max-width: 480px) {
margin-top: -110px;
margin-left: 177px;
font-size: 15px;
font-weight: 700;
}
`;

export const OperationalSystemContainer = styled.div`
display: flex;
position: absolute;
height: 28px;
width: 73px;
margin-left: 242px;
margin-top: 10px;
border-radius: 7px;
background-color:rgb(65, 1, 1);

span {
display: flex;
width: 100%;
justify-content: center;
align-items: center;
font-weight: 700;
font-size: 13px;
border-radius: 7px;
color: #fff;
}

@media(max-width: 1779px) {
margin-left: 239px;
margin-top: 10px;
}

@media(max-width: 819px) {
height: 20px;
width: 63px;
margin-left: 155px;
margin-top: 6px;

span {
font-size: 11px;
}
}

@media(max-width: 480px) {
margin-left: 177px;
}
`;

export const InfoContainer = styled.div`
display: flex;
width: 442px;
height: 50px;
margin-left: 242px;
margin-top: 55px;

@media(max-width: 1779px) {
width: 355px;
margin-left: 230px;
margin-top: 48px;
}

@media(max-width: 819px) {
position: relative;
margin-left: 0px;
margin-top: 100px;
width: 100%;
}
`;

export const DiscountContainer = styled.div`
display: flex;
position: absolute;
width: 58px;
height: 30px;
margin-top: 7px;
border-radius: 6px;
background: linear-gradient(to right,rgb(88, 44, 0),rgb(141, 96, 12),rgb(148, 96, 1));

span {
display: flex;
width: 100%;
align-items: center;
justify-content: center;
border-radius: 10px;
font-weight: 750;
font-size: 17px;
color: #fff;
}

@media(max-width: 1779px) {
width: 60px;
height: 30px;
margin-top: 18px;
margin-left: 10px;

span {
font-weight: 700;
font-size: 16px;
}
}

@media(max-width: 819px) {
width: 55px;
height: 30px;
margin-top: -47px;
margin-left: 155px;
}

@media(max-width: 480px) {
margin-left: 177px;
}
`;

export const PriceContainer = styled.span`
display: flex;
position: absolute;
width: fit-content;
height: fit-content;
margin-left: 70px;
margin-top: 10px;
font-weight: 800;
font-size: 18px;
color: #fff;

@media(max-width: 1779px) {
margin-top: 21px;
font-size: 18px;
margin-left: 80px;
}

@media(max-width: 819px) {
 margin-left: 225px;
 margin-top: -44px;
 font-size: 17px;
}

@media(max-width: 480px) {
margin-left: 247px;
}
`;

export const BuyContainer = styled.div`
display: flex;
position: absolute;
width: 140px;
height: 41px;
margin-left: 250px;
border-radius: 9px;
transition: box-shadow 0.3s ease;
background: linear-gradient(to right, #fff176, #ffee58, #fff200);

  &:hover {
    box-shadow: 0 0 4px #ffee58, 0 0 15px #fff200;
  }

  span  {
  display: flex;
  align-items: center;
  width: fit-content;
  height: fit-content;
  margin-left: 7px;
  margin-top: 10px;
  font-weight: bold;
  font-size: 16px;
  }

@media(max-width: 1779px) {
width: 125px;
height: 37px;
margin-top: 11px;
margin-left: 180px;

span {
margin-top: 11px;
margin-left: 11px;
font-size: 14px;}
}

@media(max-width: 819px) {
width: 270px;
height: 35px;
margin-left: 20px;

span {
margin-left: 13px;
margin-top: 9px;
}
}

@media(max-width: 480px) {
width: 365px;
}
`;

export const ShoppingIconContainer = styled.img`
display: flex;
width: 20px;
height: 20px;
margin-top: 10px;
margin-left: 25px;

@media(max-width: 1779px) {
width: 18px;
height: 18px;
margin-left: 16px;
}

@media(max-width: 819px) {
width: 21px;
height: 21px;
margin-top: 6px;
margin-left: 100px;
}

@media(max-width: 480px) {
margin-left: 150px;
}
`;

export const FavoriteButton = styled.div`
display: flex;
position: absolute;
width: 41px;
height: 41px;
margin-left: 400px;
border-radius: 10px;
background-color: #fff;
transition: box-shadow 0.3s ease;

&:hover {
 box-shadow: 0 0 24px #ff073a;
}

@media(max-width: 1779px) {
width: 37px;
height: 37px;
margin-top: 11px;
margin-left: 315px;
}

@media(max-width: 819px) {
width: 35px;
height: 35px;
margin-left: 300px;
}

@media(max-width: 480px) {
width: 35px;
height: 35px;
margin-left: 395px;
}
`;

export const FavoriteIcon = styled.img`
display: flex;
width: 15px;
height: 15px;
padding: 4px;

@media(max-width: 1779px) {
padding: 3px;
}

@media(max-width: 819px) {
width: 13px;
height: 13px;
}
`;