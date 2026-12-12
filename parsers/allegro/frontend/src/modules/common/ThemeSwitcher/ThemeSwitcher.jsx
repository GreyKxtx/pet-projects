import PropTypes from 'prop-types';
import { LuMoon, LuSun } from "react-icons/lu";
import { Switcher, SwitcherBox } from "./ThemeSwitcher.styled";

export default function ThemeSwitcher({open}) {
    return (
        <SwitcherBox>
            {open &&
                <>
                    <LuSun className="icon" />
                        <Switcher />
                    <LuMoon className="icon"/>
                </>
            }
        </SwitcherBox>
    )
}

ThemeSwitcher.propTypes = {
    open: PropTypes.bool,
}