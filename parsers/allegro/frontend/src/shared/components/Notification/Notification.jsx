import PropTypes from 'prop-types';
import { LuAlertTriangle, LuCheckCircle, LuInfo, LuXCircle } from "react-icons/lu";
import { Description, TextContainer, Title } from "./Notification.styled";


export default function Notification({ type, description }) {
    const title = () => {
        switch (type) {
            case 'success':
                return 'Success';
            case 'error':
                return 'Error';
            case 'warning':
                return 'Warning';
            case 'info':
                return 'Info';
            default:
                return 'Something has happened';
        }
    };

    const Icon = () => {
        switch (type) {
            case 'success':
                return <LuCheckCircle />;
            case 'warning':
                return <LuAlertTriangle />;
            case 'error':
                return <LuXCircle />;
            case 'info':
                return <LuInfo />;
            default:
                return <div style={{display: 'none'}}/>
        }
    };

    return (
        <TextContainer type={type}>
            <Icon type={type} />
            <div>
                <Title variant='body2' type={type}>{type ? title(): 'Something has happened'}</Title>
                {description && <Description variant='caption'>{description}</Description>}
            </div>
        </TextContainer>

    );
}

Notification.propTypes = {
    description: PropTypes.string,
    type: PropTypes.string,
};