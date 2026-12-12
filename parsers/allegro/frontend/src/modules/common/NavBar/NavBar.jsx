import { Container, MainBox, NavBox, NavDrawer } from "./NavBar.styled";
import { Outlet, useLocation } from '@tanstack/react-router';
import { Suspense, useState } from 'react';
import MainMenu from './MainMenu';
import QuickActionsMenu from './QuickActionsMenu';
import AccountMenu from './AccountMenu';
import UserMenu from './UserMenu';
import HomePage from "pages/HomePage";
import user from "shared/utils/fakeData/user";
import PostsDialog from "modules/posts/PostsDialog";
import ProductsDialog from "modules/products/ProductsDialog";

export default function NavBar() {
    const [isOpenProductDialog, setIsOpenProductDialog] = useState(null);
    const [isOpenPostDialog, setIsOpenPostDialog] = useState(null);
    const [isExpanded, setIsExpanded] = useState(true);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    const onNewPost = () => {
        setIsOpenPostDialog(!isOpenPostDialog);
    };

    const onNewProduct = () => {
        setIsOpenProductDialog(!isOpenProductDialog);
    };

    const onExpandToggle = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <Container>
            <NavBox component="nav" aria-label="navigation">
                <NavDrawer variant='permanent' open={isExpanded}>
                    <MainMenu open={isExpanded} onExpandToggle={onExpandToggle} />
                    <QuickActionsMenu open={isExpanded} onNewPost={onNewPost} onNewItem={onNewProduct} />
                    <AccountMenu open={isExpanded} />
                    <UserMenu open={isExpanded} user={user} />
                </NavDrawer>
            </NavBox>
            <MainBox component="main">
                <Suspense>
                    {isHomePage ? <HomePage /> : <Outlet />}
                    {isOpenPostDialog && 
                        <PostsDialog
                            isOpen={isOpenPostDialog}
                            onClose={onNewPost}
                        />
                    }
                    {isOpenProductDialog && 
                        <ProductsDialog
                            isOpen={isOpenProductDialog}
                            onClose={onNewProduct}
                        />
                    }
                </Suspense>
            </MainBox>
        </Container>)
}