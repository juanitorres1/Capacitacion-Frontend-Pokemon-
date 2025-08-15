import styled from 'styled-components';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const PaginationContainer = styled.div`
    display: flex;
    justify-content: center;
    gap: 10px;
    margin: 20px 0;
`;

const PaginationButton = styled.button<{ disabled: boolean }>`
    padding: 10px 15px;
    background-color: ${({ disabled }) => disabled ? '#ccc' : '#007bff'};
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.2s ease;

`;

const PageInfo = styled.span`
    padding: 10px 15px;
    background-color: #f8f9fa;
    border-radius: 5px;
    display: flex;
    align-items: center;
    font-weight: 500;
    color: #495057;
    border: 1px solid #dee2e6;
`;

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    const handlePreviousPage = () => {
        onPageChange(Math.max(1, currentPage - 1));
    };

    const handleNextPage = () => {
        onPageChange(Math.min(totalPages, currentPage + 1));
    };

    return (
        <PaginationContainer>
            <PaginationButton
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
            >
                ← Anterior
            </PaginationButton>

            <PageInfo>
                {currentPage} de {totalPages}
            </PageInfo>

            <PaginationButton
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
            >
                Siguiente →
            </PaginationButton>
        </PaginationContainer>
    );
}