import styled from "styled-components";

interface MenuProps {
  openMenu: boolean;
}

interface GamesContainerProps {
  openGamesContainer: boolean;
}

interface GiftsContainerProps {
  openGiftsContainer: boolean;
}

export const Overlay = styled.div<MenuProps>`

@media(max-width: 819px) {
  display: ${({ openMenu }) => openMenu ? 'block' : 'none'};
  opacity: ${({ openMenu }) => openMenu ? '1' : '0'};
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  background-color: rgba(0, 0, 0, 0.5);
 z-index: 1;
 transition: 0.3s;
}
`;

export const MenuContainer = styled.div<MenuProps>`
display: none;

@media(max-width: 819px) {
display: flex;
overflow: ${({ openMenu }) => openMenu ? 'visible' : 'hidden'};
width: ${({ openMenu }) => openMenu ? '290px' : '0px'};
height: 100%;
 box-sizing: border-box;
 top: -1px;
 align-items: center;
 flex-direction: column;
 position: fixed;
background: linear-gradient(
to bottom,
rgb(200, 0, 32) 0%,
rgb(160, 0, 27) 50%,
rgb(78, 6, 14)100%
);
box-shadow: inset 2px 2px 5px rgba(120, 0, 20, 0.3), inset -2px -2px 5px rgba(255, 100, 120, 0.2);

 z-index: 2;
 transition: 0.3s;
}
`;

export const GamesContainer = styled.div<GamesContainerProps>`
display: none;

@media(max-width:819px) {
display: flex;
width: 94%;
height: 50px;
margin-top: 70px;
border-radius: 10px;
cursor: pointer;
background-color: ${({ openGamesContainer }) => openGamesContainer ? 'rgb(121, 0, 16)' : 'none'};

span {
height: fit-content;
margin-top: 14px;
margin-left: 20px;
font-size: 17px;
font-weight: bold;
color: #fff;
}

}
`;

export const GamesDropDownMenu = styled.div<GamesContainerProps>`
display: none;

@media(max-width: 819px) {
display: flex;
flex-direction: column;
overflow: hidden;
width: 94%;
height: ${({ openGamesContainer }) => openGamesContainer ? 'auto' : '0px'};
max-height: ${({ openGamesContainer }) => openGamesContainer ? '300px' : '0px'};
opacity: ${({ openGamesContainer }) => openGamesContainer ? '1' : '0'};
transform: ${({ openGamesContainer }) => openGamesContainer ? 'translateY(0)' : 'translateY(-10px)'};
margin-top: 10px;
row-gap: 15px;
border-radius: 10px;
transition: all 0.3s ease-in-out;
}
`;

export const GiftsContainer = styled.div<GiftsContainerProps>`
display: none;

@media(max-width: 819px) {
display: flex;
width: 94%;
height: 50px;
margin-top: 15px;
border-radius: 10px;
cursor: pointer;
background-color: ${({ openGiftsContainer }) => openGiftsContainer ? 'rgb(121, 0, 16)' : 'none'};

span {
height: fit-content;
width: fit-content;
margin-top: 14px;
margin-left: 20px;
font-size: 17px;
font-weight: bold;
color: #fff;
}

}
`;

export const GiftsDropDownMenu = styled.div<GiftsContainerProps>`
display: none;

@media(max-width: 819px) {
display: flex;
flex-direction: column;
overflow: hidden;
width: 94%;
height: ${({ openGiftsContainer }) => openGiftsContainer ? 'auto' : '0px'};
max-height: ${({ openGiftsContainer }) => openGiftsContainer ? '300px' : '0px'};
opacity: ${({ openGiftsContainer }) => openGiftsContainer ? '1' : '0'};
transform: ${({ openGiftsContainer }) => openGiftsContainer ? 'translateY(0)' : 'translateY(-10px)'};
margin-top: 10px;
row-gap: 15px;
border-radius: 10px;
transition: all 0.3s ease-in-out;
}
`;


export const OptionsContainer = styled.div`
display: none;

@media(max-width: 819px) {
display: flex;
width: 100%;
height: 50px;
border-radius: 10px;
cursor: pointer;
transition: 1s;

span {
display: flex;
height: fit-content;
margin-top: 16px;
margin-left: 20px;
font-size: 15px;
font-weight: bold;
color: #000;
}


&:hover{
  background: linear-gradient(
    to bottom,
    rgb(128,0,19) 0%,
    rgb(172,0,26) 50%,
    rgb(236,0,32) 100%
);
  box-shadow: inset 2px 2px 5px rgba(120, 0, 20, 0.3), inset-2px -2px 5px rgba(255, 100, 120, 0.2);
}

}
`;

export const OptionsIcons = styled.img`
display: none;

@media(max-width: 819px) {
  display: flex;
  width: 25px;
  height: 25px;
  margin-top: 13px;
  margin-left: 20px;
}
`;

export const Icon = styled.img`
display: none;

@media(max-width: 819px) {
  display: flex;
  width: 30px;
  height: 40px;
  margin-top: 5px;
  margin-left: 20px;
  border-radius: 60px;
}
`;

export const DefaultArrow = styled.img`
display: none;

@media(max-width: 819px) {
  display: flex;
  width: 17px;
  height: fit-content;
  position: absolute;
  margin-top: 18px;
  left: 250px;
}
`;