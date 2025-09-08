import styled from "styled-components";

export const Container = styled.div`
display: flex;
max-width: 97%;
width: 365px;
height: 410px;
border-radius: 20px;
transition: 0.3s;

&:hover {
background-color: rgb(250, 38, 38);
}

@media(max-width: 1779px) {
width: 295px;
height: 408px;
}

@media(max-width: 819px) {
width: 340px;
height: 385px;
}

@media(max-width: 480px) {
width: 218px;
height: 335px;
margin-left: 3px;
}
`;

export const PriceContainer = styled.div`
display: flex;
width: fit-content;
height: fit-content;
margin-top: -32px;
margin-left: 110px;

span {
  font-size: 20px;
  font-weight: 800;
  border-radius: 9px;
  color: #fff;
}
`;

export const BuyContainer = styled.div`
display: flex;
width: 100px;
height: 30px;
margin-left: 115px;
margin-top: -32px;
border-radius: 9px;
transition: box-shadow 0.3s ease;

span {
height: fit-content;
font-weight: bold;
font-size: 20px;
color: #fff;
background-color: none;
}

&:hover {
box-shadow: 0 0 4px #ffee58, 0 0 15px #fff200;
}

@media(max-width: 1779px) {
  margin-left: 105px;
  margin-top: -27px;

  span { font-size: 18px; }
}

@media(max-width: 819px) {
  display: none;
}
`;

export const ResponsiveBuyContainer = styled.div`
display: none;

@media(max-width: 819px) {
display: flex;
justify-content: center;
width: 285px;
height: 36px;
margin-left: 25px;
margin-top: 20px;
border-radius: 9px;
transition: box-shadow 0.3s ease;
background: linear-gradient(to right, #fff176, #ffee58, #fff200);

  &:hover {
  box-shadow: 0 0 4px #ffee58, 0 0 15px #fff200;
}

span {
height: fit-content;
margin-top: 6px;
margin-left: 12px;
font-size: 17px;
font-weight: 700;
color: #000;
}
}

@media(max-width: 480px) {
width: 193px;
height: 30px;
margin-left: 10px;

span {
font-size: 14px;
}
}
`;

export const ShoppingIconContainer = styled.img`
display: none;
width: 22px;
height: 22px;
margin-top: 8px;
margin-left: 44px;

@media(max-width: 1779px) {
width: 20px;
height: 20px;
margin-top: 10px;
margin-left: 25px
}

@media(max-width: 819px) {
display: flex;
width: 23px;
height: 23px;
margin-top: 5px;
margin-left: 0px;
}

@media(max-width: 819px) {
width: 18px;
height: 18px;
}
`;

export const FavoriteButton = styled.div`
position: absolute;
display: none;
width: 35px;
height: 35px;
right: 10px;
margin-top: 125px;
border-radius: 10px;
background-color: #fff;
transition: box-shadow 0.3s ease;

&:hover {
  box-shadow: 0 0 24px #ff073a;
}

@media(max-width: 819px) {
  display: flex;
  width: 40px;
  height: 40px;
  margin-top: 105px;
}

@media(max-width: 480px) {
  width: 32px;
  height: 32px;
  margin-top: 90px;
}
`;

export const FavoriteIcon = styled.img`
display: flex;
width: 15px;
height: 15px;
padding-top: 2px;
padding-left: 2px;

@media(max-width: 819px) {
  width: 20px;
  height: 20px;
}

@media(max-width: 480px) {
  width: 13px;
  height: 13px;
}
`;

export const PromoBannerContainer = styled.div`
position: relative;
height: 400px;
width: 350px;
border-radius: 20px;
background: linear-gradient(to right, rgb(95, 0, 0), rgb(100, 9, 9), rgb(110, 11, 11));
cursor: pointer;

&:hover > ${BuyContainer} {
  display: flex;
  background: linear-gradient(to right, #fff176, #ffee58, #fff200);
  width: 220px;
  height: 40px;
  margin-top: -37px;

  span {
    height: fit-content;
    width: fit-content;
    font-weight: bold;
    font-size: 17px;
    margin-top: 10px;
    margin-left: 17px;
    color: #000;
    background-color: none;
  }

  @media(max-width: 1779px) {
  width: 160px;
  margin-top: -36px;

  span {
  margin-top: 12px;
  margin-left: 13px;
  font-size: 15px;
  }

  }

  @media(max-width: 819px) {
  display: none;
  }
}

&:hover ${FavoriteButton} {
  display: flex;
}

&:hover ${PriceContainer} {
display: none;

@media(max-width: 819px) {display: flex}
}

&:hover > ${BuyContainer} > ${ShoppingIconContainer} {
  display: block;
}

@media(max-width: 1779px) {
  width: 290px;
}

@media(max-width: 819px) {
  height: 375px;
  width: 335px;
}

@media(max-width: 480px) {
  height: 325px;
  width: 215px;
}
`;

export const PlataformContainer = styled.div`
display: flex;
justify-content: center;
align-items: center;
width: 100%;
height: 30px;
border-radius: 20px 20px 0px 0px;
background: linear-gradient(to right, rgb(95, 0, 0), rgb(100, 9, 9), rgb(110, 11, 11));

span {
  display: flex;
  align-items: center;
  margin-left: 10px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}

@media(max-width: 819px) {
  height: 35px;

span {
    font-size: 16px;
    font-weight: 600;
  }
}

@media(max-width: 480px) {
  height: 25px;

span {
    font-size: 13px;
  }
}
`;

export const PlataformIcon = styled.img`
display: flex;
width: 13px;
height: 20px;

@media(max-width: 819px) {
  width: 17px;
  height: 22px;
}

@media(max-width: 480px) {
  width: 13px;
  height: 18px;
  margin-top: 2px;
}
`;

export const ImageBannerContainer = styled.div`
display: flex;
width: 100%;
height: fit-content;
object-fit: cover;
object-position: center;
`;

export const ImageBanner = styled.img`
display: flex;
width: 100%;
height: 170px;
object-fit: cover;
object-position: center;

@media(max-width: 819px) {
  height: 155px;
  object-position: 0px 5%;
}

@media(max-width: 480px) {
  height: 130px;
  object-position: 40% 0px;
}
`;

export const GameName = styled.span`
display: flex;
height: fit-content;
width: fit-content;
margin-top: 25px;
margin-left: 25px;
font-weight: 700;
font-size: 16px;
color: #fff;

@media(max-width: 819px) {
  margin-top: 10px;
}

@media(max-width: 480px) {
  margin-left: 10px;
  font-size: 14px;
}
`;

export const OperationalSystemContainer = styled.div`
display: flex;
height: 20px;
width: 67px;
margin-top: 15px;
margin-left: 28px;
border-radius: 7px;
background-color: rgb(65, 1, 1);

span  {
  display: flex;
  margin-left: 8px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
}

@media(max-width: 819px) {margin-top: 10px;}

@media(max-width: 480px) {
width: 64px;
height: 18px;
margin-left: 10px;

span {font-size: 11px;}
}
`;

export const DiscountContainer = styled.div`
display: flex;
height: 35px;
width: 70px;
margin-top: 60px;
margin-left: 25px;
border-radius: 6px;
background: linear-gradient(to right, rgb(88, 44, 0), rgb(141, 96, 12), rgb(148, 96, 1));

span {
display: flex;
width: fit-content;
margin-top: 5px;
margin-left: 13px;
border-radius: 10px;
font-size: 18px;
font-weight: 800;
color: #fff;
}

@media(max-width: 1779px) {
height: 30px;
width: 65px;

span { font-size: 15px; }
  }

@media(max-width: 819px) {
margin-top: 20px;
margin-left: 25px;

span {
margin-top: 3px;
margin-left: 13px;
font-weight: 700;
font-size: 17px;
}
}

@media(max-width: 480px) {
height: 25px;
width: 55px;
margin-top: 18px;
margin-left: 10px;

span {font-size: 14px;}

}
`;