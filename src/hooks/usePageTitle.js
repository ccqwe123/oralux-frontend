import { useEffect } from 'react';

const usePageTitle = (title) => {
    useEffect(() => {
        document.title = title ? `${title} | Oralux` : 'Oralux';
    }, [title]);
};

export default usePageTitle;
