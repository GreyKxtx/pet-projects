import PropTypes from 'prop-types';
import { HeaderBox, PageBox } from "./PageInfoBox.styled";
import InfoBoxTitle from '../InfoBoxTitle';
import { Typography } from '@mui/material';


export default function PageInfoBox({ children, gap, title, className, marginTop = 0, date, variant }) {
    return (
        <PageBox marginTop={marginTop} gap={gap} className={className}>
            {title &&
                <HeaderBox>
                    <InfoBoxTitle variant={variant}>
                        {title}
                    </InfoBoxTitle>
                    {date &&
                        <Typography variant='h4'>
                            {date}
                        </Typography>
                    }
                </HeaderBox>
            }
            {children}
        </PageBox>
    )
}

PageInfoBox.propTypes = {
    marginTop: PropTypes.number,
    title: PropTypes.string,
    children: PropTypes.any,
    className: PropTypes.string,
    gap: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    date: PropTypes.string,
    variant: PropTypes.string,
}