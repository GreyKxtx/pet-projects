import PropTypes from 'prop-types';
import { Title } from "./SettingsFieldTitle.styled";

export default function SettingsFieldTitle({ title }) {
    return (
        <Title>
            {title}
        </Title>
    )
}

SettingsFieldTitle.propTypes = {
    title: PropTypes.string,
};
