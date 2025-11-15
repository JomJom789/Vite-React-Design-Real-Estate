
import React from 'react';
import { Property } from '@/data/properties';
import PropertyCard from './PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';

interface PropertyGridProps {
  properties: Property[];
  isLoading: boolean;
  selectedPropertyId?: string;
  onPropertySelect: (propertyId: string) => void;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties,
  isLoading,
  selectedPropertyId,
  onPropertySelect
}) => {
  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="h-64 w-full rounded-lg" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
    </div>
  );

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {properties.map((property) => (
        <div
          key={property.id}
          className="animate-fade-in"
        >
          <PropertyCard 
            property={property} 
            onSelect={onPropertySelect}
            isSelected={property.id === selectedPropertyId}
          />
        </div>
      ))}
    </div>
  );
};

export default PropertyGrid;
