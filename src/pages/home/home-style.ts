import styled from "styled-components";

export const HomeContainer = styled.div`
width: 100%;
background: linear-gradient(
to bottom,
rgb(120, 1, 18) 0%,
rgb(100, 0, 18) 50%,
rgb(66, 0, 13)100%
);
`;

export const MainContainer = styled.div`
width: 100%;
`;

export const InfoContainer = styled.div`
display: flex;
width: 58%;
height: 160px;
border-radius: 20px;
margin-left: 520px;
margin-top: 120px;
background-color: #660000;

span {
display: flex;  
height: fit-content;
width: fit-content;
font-size: 20px;
color: white;
font-weight: bold;
cursor: default;

&:nth-child(2) {
    margin-top: 50px;
    margin-left: 20px;
}

&:nth-child(3) {
    font-size: 30px;
    margin-top: 70px;
    margin-left: -41px;
}


&:nth-child(5) {
    margin-top: 50px;
    margin-left: 20px;
}

&:nth-child(6) {
    font-size: 30px;
    margin-top: 70px;
    margin-left: -107px;
}

&:nth-child(8) {
    margin-top: 50px;
    margin-left: 20px;
}

&:nth-child(9) {
    font-size: 30px;
    margin-top: 70px;
    margin-left: -87px;
}
}

@media(max-width: 2309px) {
width: 1470px;
margin-left: 400px;
}

@media(max-width: 1920px) {
height: 140px;
margin-left: 212px;
}

@media(max-width: 1779px) {
width: 1260px;
margin-left: 150px;
margin-top: 90px;

span {
&:nth-child(2) {
    margin-top: 40px;
    margin-left: 20px;
    
}

&:nth-child(3) {
width: 152px;
font-size: 25px;
margin-top: 65px;
margin-left: -41px;
}


&:nth-child(5) {
    margin-top: 40px;
    margin-left: 20px;
}

&:nth-child(6) {
    font-size: 25px;
    margin-top: 65px;
    margin-left: -107px;
}

&:nth-child(8) {
    margin-top: 40px;
    margin-left: 20px;
}

&:nth-child(9) {
    font-size: 25px;
    margin-top: 65px;
    margin-left: -88px;
    
}
}
}

@media(max-width: 1200px) {
width: 90%;
margin-left: 5%;
margin-top: 60px;
height: auto;
flex-wrap: wrap;
padding: 20px;

span {
    &:nth-child(2) {
        margin-left: 10px;
        margin-top: 30px;
    }
    
    &:nth-child(3) {
        font-size: 24px;
        margin-left: -20px;
        margin-top: 50px;
    }
    
    &:nth-child(5) {
        margin-left: 10px;
        margin-top: 30px;
    }
    
    &:nth-child(6) {
        font-size: 24px;
        margin-left: -60px;
        margin-top: 50px;
    }
    
    &:nth-child(8) {
        margin-left: 10px;
        margin-top: 30px;
    }
    
    &:nth-child(9) {
        font-size: 24px;
        margin-left: -50px;
        margin-top: 50px;
    }
}
}

@media(max-width: 819px) {
width: 712px;
margin-left: 35px;
margin-top: 70px;

span {
    &:nth-child(2) {
        font-size: 17px;
        margin-top: 8px;
        margin-left: 15px;
    }
    
    &:nth-child(3) {
        font-size: 20px;
        margin-left: -35px;
        margin-top: 28px;
    }
    
    &:nth-child(5) {
        font-size: 17px;
        margin-left: 15px;
        margin-top: 10px;
    }
    
    &:nth-child(6) {
        font-size: 20px;
        margin-left: -91px;
        margin-top: 30px;
    }
    
    &:nth-child(8) {
        font-size: 17px;
        margin-left: 15px;
        margin-top: 7px;
    }
    
    &:nth-child(9) {
        font-size: 20px;
        margin-left: -75px;
        margin-top: 30px;
    }
}

@media(max-width: 480px) {
width: 412px;
margin: 30px auto 0 auto;

span {
    &:nth-child(2) {
    font-size: 15px;
    margin-top: -55px;
    margin-left: 80px;
    }
    
    &:nth-child(3) {
        font-size: 18px;
        margin-left: 80px;
        margin-top: -10px;
    }
    
    &:nth-child(5) {
        font-size: 15px;
        margin-left: 80px;
        margin-top: -55px;
    }
    
    &:nth-child(6) {
        font-size: 18px;
        margin-left: 80px;
        margin-top: -10px;
    }
    
    &:nth-child(8) {
        font-size: 15px;
        margin-left: 80px;
        margin-top: -50px;
    }
    
    &:nth-child(9) {
        font-size: 18px;
        margin-left: 80px;
        margin-top: -10px;
    }

}
`;

export const VerifiedIconContainer = styled.img`
width: 55px;
height: 55px;
margin-top: 55px;
margin-left: 60px;

@media(max-width: 1779px) {
margin-top: 45px;
}

@media(max-width: 819px) {
width: 45px;
height: 45px;
margin-top: 10px;
margin-left: 10px;
}

@media(max-width: 480px) {
width: 42px;
height: 42px;
margin-left: 20px;
}
`;

export const ShieldIconContainer = styled.img`
width: 55px;
height: 55px;
margin-left: 15%;
margin-top: 50px;

@media(max-width: 1779px) {
margin-top: 45px;
}

@media(max-width: 819px) {
width: 45px;
height: 45px;
margin-top: 10px;
margin-left: 10px;
}

@media(max-width: 480px) {
width: 42px;
height: 42px;
margin-top: 25px;
margin-left: 20px;
}
`;

export const ControllerIconContainer = styled.img`
width: 55px;
height: 55px;
margin-left: 18%;
margin-top: 50px;

@media(max-width: 1779px) {
margin-top: 45px;
}

@media(max-width: 819px) {
width: 45px;
height: 45px;
margin-top: 10px;
margin-left: 40px;
}

@media(max-width: 480px) {
width: 35px;
height: 35px;
margin-top: 25px;
margin-left: 20px;
}
`;

export const MobileColumn = styled.div`
display: flex;
width: 100%;
border-radius: 20px;
height: 100%;

@media(max-width: 480px) {
flex-direction: column;
row-gap: 10px;
}
`;