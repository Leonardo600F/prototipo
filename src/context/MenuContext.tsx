import { createContext, useState } from "react";

export const MenuContext = createContext({} as any);

export const MenuStorage = ({ children }: any) => {

    const [openMenu, setOpenMenu] = useState(false);

    return (
        <MenuContext.Provider value={{
            openMenu, setOpenMenu
        }}>
            {children}
        </MenuContext.Provider>
    )
}