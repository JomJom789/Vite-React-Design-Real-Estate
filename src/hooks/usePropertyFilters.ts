
import { useState, useMemo } from 'react';
import { Property } from '@/data/properties';

export interface FilterState {
  search: string;
  type: string;
  status: string;
  priceRange: number[];
  beds: string;
  baths: string;
  petAllowed: boolean;
  parking: boolean;
  selectedAmenities: string[];
  sortBy: string;
}

const initialFilters: FilterState = {
  search: '',
  type: '',
  status: '',
  priceRange: [0, 5000000],
  beds: '',
  baths: '',
  petAllowed: false,
  parking: false,
  selectedAmenities: [],
  sortBy: 'price-asc'
};

export const usePropertyFilters = (properties: Property[]) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const filteredProperties = useMemo(() => {
    let filtered = properties.filter((property) => {
      // Search filter
      if (filters.search && !property.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !property.description.toLowerCase().includes(filters.search.toLowerCase()) &&
          !property.city.toLowerCase().includes(filters.search.toLowerCase()) &&
          !property.address.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      // Type filter - only apply if filter has a value
      if (filters.type && filters.type !== '' && property.type !== filters.type) {
        return false;
      }

      // Status filter - only apply if filter has a value  
      if (filters.status && filters.status !== '' && property.status !== filters.status) {
        return false;
      }

      // Price range filter
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false;
      }

      // Beds filter - only apply if filter has a value
      if (filters.beds && filters.beds !== '' && property.beds < parseInt(filters.beds)) {
        return false;
      }

      // Baths filter - only apply if filter has a value
      if (filters.baths && filters.baths !== '' && property.bath < parseInt(filters.baths)) {
        return false;
      }

      // Pet allowed filter - check against isPetAllowed property
      if (filters.petAllowed && !property.isPetAllowed) {
        return false;
      }

      // Parking filter - check against haveParking property
      if (filters.parking && !property.haveParking) {
        return false;
      }

      // Selected amenities filter
      if (filters.selectedAmenities.length > 0) {
        // Check if property has all selected amenities
        const hasAllSelectedAmenities = filters.selectedAmenities.every(
          amenity => property.amenities.includes(amenity)
        );
        if (!hasAllSelectedAmenities) {
          return false;
        }
      }

      return true;
    });

    // Sort properties
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'beds-desc':
          return b.beds - a.beds;
        case 'sqf-desc':
          return b.sqf - a.sqf;
        default:
          return 0;
      }
    });

    return filtered;
  }, [filters, properties]);

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.type && filters.type !== '') count++;
    if (filters.status && filters.status !== '') count++;
    if (filters.beds && filters.beds !== '') count++;
    if (filters.baths && filters.baths !== '') count++;
    if (filters.petAllowed) count++;
    if (filters.parking) count++;
    if (filters.selectedAmenities.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000000) count++;
    return count;
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  return {
    filters,
    setFilters,
    filteredProperties,
    getActiveFilterCount,
    clearFilters
  };
};
