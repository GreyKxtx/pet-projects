import PropTypes from 'prop-types';
import { LuSettings2 } from "react-icons/lu";
import { ActionButton } from "./SearchToolsButton.styled";

export default function SearchToolsButton({ icon, text, onClick, active }) {
    return (
        <ActionButton onClick={onClick} active={active ? 'active' : ''}>
            {icon && <LuSettings2/>}
            {text}
        </ActionButton>
    )
}

SearchToolsButton.propTypes = {
    icon: PropTypes.bool,
    text: PropTypes.string,
    onClick: PropTypes.func,
    active: PropTypes.bool,
}