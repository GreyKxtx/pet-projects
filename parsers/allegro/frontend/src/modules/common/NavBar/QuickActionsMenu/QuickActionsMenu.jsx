import { List } from '@mui/material';
import PropTypes from 'prop-types';
import { LuPlus, LuPlusSquare } from "react-icons/lu";
import MenuLabel from "shared/components/sidebar/MenuLabel";
import QuickActionButton from "shared/components/sidebar/QuickActionButton";

export default function QuickActionsMenu({onNewItem, onNewPost, open}) {
    return (
        <div>
            <MenuLabel open={open}>Quick Action</MenuLabel>
            <List>
                <QuickActionButton
                    onClick={onNewItem}
                >
                    <LuPlus />
                    {open && <span>Add new item</span>}
                </QuickActionButton>
                <QuickActionButton
                    onClick={onNewPost}
                >
                    <LuPlusSquare />
                    {open && <span>Add new listing to eBay</span>}
                </QuickActionButton>
            </List>
        </div>
        
    );
}

QuickActionsMenu.propTypes = {
    onNewItem: PropTypes.func,
    onNewPost: PropTypes.func,
    open: PropTypes.bool,
}