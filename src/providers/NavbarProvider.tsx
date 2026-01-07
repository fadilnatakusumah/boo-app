import { createContext, PropsWithChildren, useContext, useState } from "react";

export const NavbarContext = createContext({
  toggle: false,
  setToggle: (value: boolean) => {},
});

export const NavbarProvider = ({ children }: PropsWithChildren) => {
  const [toggle, setToggle] = useState(false);

  return (
    <NavbarContext.Provider
      value={{
        toggle,
        setToggle,
      }}
    >
      {children}
    </NavbarContext.Provider>
  );
};

export function useNavbarContext() {
  return useContext(NavbarContext);
}
