import PropTypes from 'prop-types';
import defaultAvatar from 'images/defaultAvatar.jpg';
import SettingsFieldTitle from "shared/components/settings/SettingsFieldTitle";
import { PictureFormWrapper, PictureWrapper } from "./ProfilePictureForm.styled";
import MainButton from "shared/components/buttons/MainButton";
import HiddenInput from 'shared/components/dialog/HiddenInput';

export default function ProfilePictureForm({image, onChangeImage}) {
    return (
        <PictureFormWrapper>
            <SettingsFieldTitle title="Profile Picture" />
            <PictureWrapper>
                <img src={image ?? defaultAvatar} alt="user avatar" />
                <MainButton component='label' role={undefined}>
                    Change Profile Picture
                    <HiddenInput accept="image/*" />
                </MainButton>
            </PictureWrapper>
        </PictureFormWrapper>
    )
}

ProfilePictureForm.propTypes = {
    image: PropTypes.string,
    onChangeImage: PropTypes.func,
};