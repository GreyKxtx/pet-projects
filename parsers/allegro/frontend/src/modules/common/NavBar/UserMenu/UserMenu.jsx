import PropTypes from 'prop-types';
import ThemeSwitcher from "modules/common/ThemeSwitcher";
import { AvatarWrapper, UserEmail, UserInfo, UserMenuWrapper, UserName, UserWrapper } from "./UserMenu.styled";
import defaultAvatar from 'images/defaultAvatar.jpg';
import Line from "shared/components/common/Line";

export default function UserMenu({user, open}) {
    return (
        <UserMenuWrapper>
            <ThemeSwitcher open={open} />
            <Line color='light' />
            <UserWrapper>
                <AvatarWrapper>
                    <img src={user?.avatar ?? defaultAvatar} alt='user avatar'/>
                </AvatarWrapper>
                {open && <UserInfo>
                    <UserName variant="body1">{user?.firstName} {user?.lastName}</UserName>
                    <UserEmail variant="body1">{user?.email}</UserEmail>
                </UserInfo>}
            </UserWrapper>
        </UserMenuWrapper>
    )
}

UserMenu.propTypes = {
    user: PropTypes.object,
    open: PropTypes.bool,
}