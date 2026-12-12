import PropTypes from 'prop-types';
import { Grid } from './CardGrid.styled';

export default function CardGrid({ children }) {
    return (
        <Grid>
            {children}
        </Grid>
    )
}

CardGrid.propTypes = {
    children: PropTypes.any,
}