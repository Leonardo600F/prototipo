import { useState, useRef, useEffect, useContext } from "react";
import { MenuContext } from "../../context/MenuContext";

import {
    Container,
    MenuButtonContainer,
    MenuButtonIcon,
    LogoContainer,
    SearchContainer,
    SearchInputContainer,
    ClearButton,
    CloseImg,
    ProductsIconContainer,
    GamesContainer,
    DropDownMenuIconContainer,
    GiftsContainer,
    UserContainer,
    ShoppingContainer,
    ShoppingIconContainer,
    LoginContainer,
    LoginIconContainer,
    SearchInput,
    SearchIconButton,
    SearchIcon,
    ResponsiveSearchIcon,
    GamesDropDownMenu,
    GiftCardsDropDownMenu,
    GamesDropDownMenuContent,
    GiftCardsDropDownMenuContent,
    Logo
} from './header-style';

import MenuIcon from "../../assets/icon-menu-white.png";
import LensIcon from '../../assets/icon-search.png';
import LensIconRed from '../../assets/icon-search-red.png';
import LensIconWhite from '../../assets/icon-search-white.png';
import CloseIcon from "../../assets/icon-close.png";
import GamesIcon from '../../assets/icon-controller.png';
import GiftCardsIcon from '../../assets/icon-gift-card.png';
import ShoppingIcon from '../../assets/icon-shopping.png';
import LoginIcon from '../../assets/icon-login.png';
import XboxBlackIcon from '../../assets/logo-xbox-black.png';
import PlaystationBlackIcon from '../../assets/logo-playstation-black.png';
import NintendoBlackIcon from '../../assets/logo-nintendo-black.png';
import SteamLogo from '../../assets/logo-steam-black-2.png';
import PlayStoreLogo from '../../assets/logo-play-black.png';
import EpicGamesLogo from '../../assets/logo-epic-games-black.png';

export default function Header() {

    const { openMenu, setOpenMenu } = useContext(MenuContext);
    const [openSearchBar, setOpenSearchBar] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [clearButton, setClearButton] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const searchContainerRef = useRef<HTMLDivElement>(null);

    const search = () => {
        setOpenSearchBar(true);
        setTimeout(() => {
            if (inputRef.current) {
                inputRef.current.focus()
            }
        }, 100);
    }

    function handleInput(inputValue: string) {
        setInputValue(inputValue);
        if (inputValue === '') {
            setClearButton(false);
        } else {
            setClearButton(true);
        }
    }

    const clearInput = () => {
        setInputValue('');
        setClearButton(false);
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }

    useEffect(() => {

        const handleClickOutside = (event: MouseEvent) => {
            setOpenSearchBar(false);
            setInputValue('');
            setClearButton(false);
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };

    }, []);

    return (
        <Container>

            <MenuButtonContainer onClick={() => setOpenMenu(!openMenu)}>
                <MenuButtonIcon title="Menu" src={MenuIcon} />
            </MenuButtonContainer>

            <LogoContainer>
                <Logo title="Página inicial">Huntter</Logo>
            </LogoContainer>

            <SearchContainer openSearchBar={openSearchBar}>
                <SearchInputContainer
                    ref={searchContainerRef}
                    openSearchBar={openSearchBar}
                    onClick={search}
                >
                    <SearchInput
                        openSearchBar={openSearchBar}
                        ref={inputRef}
                        value={inputValue}
                        placeholder='Procurando por algo específico?'
                        onFocus={() => setOpenSearchBar(true)}
                        onChange={(e) => {
                            handleInput(e.target.value)
                        }}

                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                setOpenSearchBar(false);
                                if (inputRef.current) {
                                    inputRef.current.blur();
                                }
                            }
                        }}

                    />

                    <ClearButton
                        clearButton={clearButton}
                        onClick={clearInput}>

                        <CloseImg src={CloseIcon} />

                    </ClearButton>

                    <SearchIconButton
                        openSearchBar={openSearchBar}
                        title="Pesquisar"
                        onClick={search}
                    >
                        <SearchIcon
                            openSearchBar={openSearchBar}
                            alt='' src={openSearchBar ? LensIconRed : LensIcon} />

                        <ResponsiveSearchIcon
                            openSearchBar={openSearchBar}
                            alt='' src={openSearchBar ? LensIconRed : LensIconWhite}
                        />
                    </SearchIconButton>

                </SearchInputContainer>
            </SearchContainer>

            <GamesContainer>
                <ProductsIconContainer alt='' src={GamesIcon} />
                <span>Jogos</span>
                <GamesDropDownMenu>

                    <GamesDropDownMenuContent>
                        <DropDownMenuIconContainer alt="" src={XboxBlackIcon} />
                        <span>Xbox</span>
                    </GamesDropDownMenuContent>

                    <GamesDropDownMenuContent>
                        <DropDownMenuIconContainer alt="" src={PlaystationBlackIcon} />
                        <span>Playstation</span>
                    </GamesDropDownMenuContent>

                    <GamesDropDownMenuContent>
                        <DropDownMenuIconContainer alt="" src={NintendoBlackIcon} />
                        <span>Nintendo</span>
                    </GamesDropDownMenuContent>

                </GamesDropDownMenu>
            </GamesContainer>

            <GiftsContainer>
                <ProductsIconContainer alt='' src={GiftCardsIcon} />
                <span>Gift Cards</span>
                <GiftCardsDropDownMenu>

                    <GiftCardsDropDownMenuContent>
                        <DropDownMenuIconContainer alt="" src={SteamLogo} />
                        <span>Steam</span>
                    </GiftCardsDropDownMenuContent>

                    <GiftCardsDropDownMenuContent>
                        <DropDownMenuIconContainer alt="" src={EpicGamesLogo} />
                        <span>Epic Games</span>
                    </GiftCardsDropDownMenuContent>

                    <GiftCardsDropDownMenuContent>
                        <DropDownMenuIconContainer alt="" src={PlayStoreLogo} />
                        <span>Play Store</span>
                    </GiftCardsDropDownMenuContent>

                </GiftCardsDropDownMenu>
            </GiftsContainer>

            <UserContainer>
                <ShoppingContainer>
                    <ShoppingIconContainer alt='' src={ShoppingIcon} />
                </ShoppingContainer>

                <LoginContainer>
                    <LoginIconContainer alt="" src={LoginIcon} />
                    <span>Entrar</span>
                </LoginContainer>
            </UserContainer>

        </Container>
    )
}