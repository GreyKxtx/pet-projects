import PropTypes from 'prop-types';
import SearchToolsButton from "shared/components/searchTools/SearchToolsButton";
import { SortButtons, ToolsWrapper } from "./SearchTools.styled";

export default function SearchTools({children, onSettings, isOpenFilter}) {
    return (
        <ToolsWrapper>
            <SortButtons>
                {children}
            </SortButtons>
            <SearchToolsButton icon active={isOpenFilter} text='View settings' onClick={onSettings}/>
        </ToolsWrapper>
    )
}

SearchTools.propTypes = {
    children: PropTypes.oneOfType([PropTypes.element, PropTypes.node]),
    isOpenFilter: PropTypes.bool,
    onSettings: PropTypes.func,
}