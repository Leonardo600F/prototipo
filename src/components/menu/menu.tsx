import { useState, useContext, useEffect } from "react";
import { MenuContext } from "../../context/MenuContext";

import {
    Overlay,
    MenuContainer,
    GamesContainer,
    GamesDropDownMenu,
    GiftsContainer,
    GiftsDropDownMenu,
    OptionsContainer,
    OptionsIcons,
    Icon,
    DefaultArrow
} from './menu-style';

import GamesIcon from '../../assets/icon-controller.png';
import GiftCardsIcon from '../../assets/icon-gift-card.png';
import ArrowDownIcon from '../../assets/icon-down-white.png';
import ArrowUpIcon from '../../assets/icon-up-white.png';
import XboxBlackIcon from '../../assets/logo-xbox-black.png';
import PlaystationBlackIcon from '../../assets/logo-playstation-black.png';
import NintendoBlackIcon from '../../assets/logo-nintendo-black.png';
import SteamLogo from '../../assets/logo-steam-black-2.png';
import EpicGamesLogo from '../../assets/logo-epic-games-black.png';
import PlayStoreLogo from '../../assets/logo-play-black.png';

export default function Menu() {

    const { openMenu, setOpenMenu } = useContext(MenuContext);
    const [openGamesContainer, setOpenGamesContainer] = useState(false);
    const [openGiftsContainer, setOpenGiftsContainer] = useState(false);

    //useEffect que gerencia a rolagem de todo o menu da parte mobile.
    useEffect(() => {
        if (openMenu) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [openMenu]);

    //Menu fecha quando se der um clique no overlay.
    const handleOverlayClick = () => {
        setOpenMenu(false);
    };

    return (
        <>
            <Overlay openMenu={openMenu} onClick={handleOverlayClick} />
            <MenuContainer openMenu={openMenu}>


                <GamesContainer openGamesContainer={openGamesContainer} onClick={() => setOpenGamesContainer(!openGamesContainer)}>
                    <Icon alt="Games Icon" src={GamesIcon} />
                    <span>Jogos</span>
                    <DefaultArrow alt="Ver mais" src={openGamesContainer ? ArrowUpIcon : ArrowDownIcon} />
                </GamesContainer>

                <GamesDropDownMenu openGamesContainer={openGamesContainer}>

                    <OptionsContainer>
                        <OptionsIcons alt="Xbox Icon" src={XboxBlackIcon} />
                        <span>Xbox</span>
                    </OptionsContainer>

                    <OptionsContainer>
                        <OptionsIcons alt="Playstation Icon" src={PlaystationBlackIcon} />
                        <span>Playstation</span>
                    </OptionsContainer>

                    <OptionsContainer>
                        <OptionsIcons alt="Nintendo Icon" src={NintendoBlackIcon} />
                        <span>Nintendo</span>
                    </OptionsContainer>

                </GamesDropDownMenu>

                <GiftsContainer openGiftsContainer={openGiftsContainer} onClick={() => setOpenGiftsContainer(!openGiftsContainer)}>
                    <Icon alt="Gifts Icon" src={GiftCardsIcon} />
                    <span>Gift Cards</span>
                    <DefaultArrow alt="Ver mais" src={openGiftsContainer ? ArrowUpIcon : ArrowDownIcon} />
                </GiftsContainer>

                <GiftsDropDownMenu openGiftsContainer={openGiftsContainer}>

                    <OptionsContainer>
                        <OptionsIcons alt="Steam Icon" src={SteamLogo} />
                        <span>Steam</span>
                    </OptionsContainer>

                    <OptionsContainer>
                        <OptionsIcons alt="Epic Games Icon" src={EpicGamesLogo} />
                        <span>Epic Games</span>
                    </OptionsContainer>

                    <OptionsContainer>
                        <OptionsIcons alt="Playstore Icon" src={PlayStoreLogo} />
                        <span>Play Store</span>
                    </OptionsContainer>

                </GiftsDropDownMenu>

            </MenuContainer>
        </>
    )
}