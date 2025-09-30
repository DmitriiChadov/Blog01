import styled from 'styled-components';

const ButtonContainer = ({ children, className, width, ...props }) => {
    return (
        <button className={className} {...props}>
            {children}
        </button>
    );
};

export const Button = styled(ButtonContainer)`
    display: flex;
    justify-content: center;
    -webkit-box-align: center;
    align-items: center;
    font-size: 18px;
    width: ${({ width = '100%' }) => width};
    height: 32px;
    border: 1px solid rgb(0, 0, 0);
    background-color: rgb(230, 230, 230);

    &:hover {
        cursor: pointer;
    }
`;
