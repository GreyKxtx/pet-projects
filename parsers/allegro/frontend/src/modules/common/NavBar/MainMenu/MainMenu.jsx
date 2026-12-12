import PropTypes from 'prop-types';
import { LuBox, LuChevronLeft, LuHome, LuRadio, LuUser } from "react-icons/lu";
import { FaEbay } from "react-icons/fa6";
import MenuLabel from "shared/components/sidebar/MenuLabel";
import { CollapseButton, LogoContainer, LogoToggleWrapper } from "./MainMenu.styled";
import Logo from "shared/components/common/Logo";
import MenuLink from "shared/components/sidebar/MenuLink";
import { List, ListItem } from '@mui/material';

export default function MainMenu({onExpandToggle, open}) {
    return (
        <div>
            <LogoToggleWrapper>
                <LogoContainer open={open}>
                    <Logo onClick={!open && onExpandToggle} open={open} />
                    {open && 'SellGlobally ERP'}
                </LogoContainer>
                {open && (
                    <CollapseButton onClick={onExpandToggle}>
                        <LuChevronLeft />
                    </CollapseButton>
                )}
            </LogoToggleWrapper>
            <MenuLabel open={open}>Discover</MenuLabel>
            <List>
                <ListItem>
                <MenuLink
                    to='/'
                    text={open && 'Home'}
                    icon={<LuHome />}
                />
                </ListItem>
                <ListItem>
                    <MenuLink
                        to='/products'
                        text={open && 'Products'}
                        icon={<LuBox />}
                    />
                </ListItem>
                <ListItem>
                    <MenuLink
                        to='/sellers'
                        text={open && 'Sellers'}
                        icon={<LuUser />}
                    />
                </ListItem>
                <ListItem>
                    <MenuLink
                        to='/parser'
                        text={open && 'Parser'}
                        icon={<LuRadio />}
                    />
                </ListItem>
                <ListItem>
                    <MenuLink
                        to='/posts'
                        text={open && 'eBay listings'}
                        icon={<FaEbay />}
                    />
                </ListItem>
            </List>
        </div>
    );
}

MainMenu.propTypes = {
    onExpandToggle: PropTypes.func,
    open: PropTypes.bool,
};