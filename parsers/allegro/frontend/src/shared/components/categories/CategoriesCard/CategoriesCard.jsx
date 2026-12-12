import PropTypes from 'prop-types';
import defaultPost from 'images/defaultPost.png';
import { Card, PostTitle } from "./CategoriesCard.styled";

export default function CategoriesCard({title, imageSrc, onCardClick}) {
    return (
        <Card onClick={() => onCardClick(title)}>
            <img src={imageSrc ?? defaultPost} alt={title} />
            <PostTitle>{title}</PostTitle>
        </Card>
    )
}

CategoriesCard.propTypes = {
    title: PropTypes.string,
    imageSrc: PropTypes.string,
    onMore: PropTypes.func,
}