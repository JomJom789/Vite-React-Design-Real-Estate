
import React from 'react';
import { Button } from '@/components/ui/button';

interface NoResultsProps {
  onClearFilters: () => void;
}

const NoResults: React.FC<NoResultsProps> = ({ onClearFilters }) => {
  return (
    <div className="text-center py-12">
      <div className="text-gray-400 text-6xl mb-4">🏠</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        No properties found
      </h3>
      <p className="text-gray-600 mb-4">
        Try adjusting your search criteria or filters
      </p>
      <Button onClick={onClearFilters}>
        Clear All Filters
      </Button>
    </div>
  );
};

export default NoResults;
