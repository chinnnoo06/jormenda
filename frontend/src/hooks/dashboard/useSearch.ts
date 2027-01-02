import { useEffect, useState } from 'react';

// searchTerm va al input; debouncedSearch (sin espacios de más) va a la consulta, para no pedir en cada tecla.
export const useSearch = (delay = 300) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm.trim()), delay);
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);

  return { searchTerm, debouncedSearch, actions: { setSearchTerm } };
};
