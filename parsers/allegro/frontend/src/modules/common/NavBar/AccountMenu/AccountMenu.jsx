import PropTypes from 'prop-types';
import { LuFileText, LuLogOut, LuSettings, LuUsers } from "react-icons/lu";
import MenuLabel from "shared/components/sidebar/MenuLabel";
import MenuLink from "shared/components/sidebar/MenuLink";
import QuickActionButton from "shared/components/sidebar/QuickActionButton";
import { AccountMenuWrapper } from "./AccountMenu.styled";
import { List, ListItem } from '@mui/material';

export default function AccountMenu({open}) {
    return (
        <AccountMenuWrapper>
            <MenuLabel open={open}>Account</MenuLabel>
            <List>
                <ListItem>
                    <MenuLink
                        to='/settings'
                        text={open && 'Settings'}
                        icon={<LuSettings />}
                    />
                </ListItem>
                <ListItem>
                    <MenuLink
                        to='/log'
                        text={open && 'Log of parser'}
                        icon={<LuFileText />}
                    />
                </ListItem>
                <ListItem>
                    <MenuLink
                        to='/employees'
                        text={open && 'Employees'}
                        icon={<LuUsers />}
                    />
                </ListItem>
                <QuickActionButton
                    className="logout"
                    onClick={() => { }}
                >
                    <LuLogOut />
                    {open && <span>Log out</span>}
                </QuickActionButton>
            </List>
        </AccountMenuWrapper>
    );
}

AccountMenu.propTypes = {
    open: PropTypes.bool,
}