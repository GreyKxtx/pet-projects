import PropTypes from 'prop-types';
import defaultPost from 'images/defaultPost.png';
import { Card, PostTitle } from "./PostCard.styled";
import MoreButton from 'shared/components/buttons/MoreButton';

export default function PostCard({title, imageSrc, onMore}) {
    return (
        <Card>
            <MoreButton onClick={onMore}/>
            <img src={imageSrc ?? defaultPost} alt={title} />
            <PostTitle>{title}</PostTitle>
        </Card>
    )
}

PostCard.propTypes = {
    title: PropTypes.string,
    imageSrc: PropTypes.string,
    onMore: PropTypes.func,
}