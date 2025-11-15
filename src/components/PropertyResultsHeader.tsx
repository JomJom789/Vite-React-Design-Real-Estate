
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface PropertyResultsHeaderProps {
  propertyCount: number;
  activeFilterCount: number;
}

const PropertyResultsHeader: React.FC<PropertyResultsHeaderProps> = ({
  propertyCount,
  activeFilterCount
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-gray-900">
          {propertyCount} Properties Found
        </h2>
        {activeFilterCount > 0 && (
          <Badge variant="secondary">
            {activeFilterCount} filters active
          </Badge>
        )}
      </div>
    </div>
  );
};

export default PropertyResultsHeader;
