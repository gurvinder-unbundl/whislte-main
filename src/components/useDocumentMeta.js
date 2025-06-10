import { useEffect } from 'react';

const useDocumentMeta = ({ description, keywords }) => {
  useEffect(() => {

    // Dynamically add meta description tag
    const metaDescription = document.createElement('meta');
    metaDescription.name = 'description';
    metaDescription.content = description || '';
    document.head.appendChild(metaDescription);

    // Dynamically add meta keywords tag
    const metaKeywords = document.createElement('meta');
    metaKeywords.name = 'keywords';
    metaKeywords.content = keywords || '';
    document.head.appendChild(metaKeywords);

    // Cleanup function to remove dynamically added meta tags
    return () => {
      document.head.removeChild(metaDescription);
      document.head.removeChild(metaKeywords);
    };
  }, [description, keywords]);
};

export default useDocumentMeta;
