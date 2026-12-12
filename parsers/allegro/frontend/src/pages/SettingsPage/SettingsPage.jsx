import ChangePasswordDialog from "modules/settings/ChangePasswordDialog";
import ProfileInfoForm from "modules/settings/ProfileInfoForm";
import ProfilePictureForm from "modules/settings/ProfilePictureForm";
import { useState } from "react";
import PageTitle from "shared/components/common/PageTitle";
import user from "shared/utils/fakeData/user";

export default function SettingsPage() {
    const [isOpenChangePassword, setIsOpenChangePassword] = useState(false);

    const onChangePasswordToggle = () => {
        setIsOpenChangePassword(!isOpenChangePassword);
    }

    return (
        <>
            <PageTitle title="Settings" />
            <ProfilePictureForm user={user} />
            <ProfileInfoForm user={user} onChangePassword={onChangePasswordToggle} />
            {isOpenChangePassword &&
                <ChangePasswordDialog
                    oldPassword={user.password}
                    onClose={onChangePasswordToggle}
                    isOpen={isOpenChangePassword}
                />
            }
        </>
    )
}