
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Search } from 'lucide-react';
import FilterControls from './filters/FilterControls';
import MobileFilterSheet from './filters/MobileFilterSheet';

interface FilterState {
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

interface SearchFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  isMobile?: boolean;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ 
  filters, 
  onFiltersChange, 
  isMobile = false
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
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
    });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.search) count++;
    if (filters.type) count++;
    if (filters.status) count++;
    if (filters.beds) count++;
    if (filters.baths) count++;
    if (filters.petAllowed) count++;
    if (filters.parking) count++;
    if (filters.selectedAmenities.length > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000000) count++;
    return count;
  };

  if (isMobile) {
    return (
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search properties..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="pl-10 pr-4"
          />
        </div>

        {/* Sort and Filter Row */}
        <div className="flex gap-2">
          <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="beds-desc">Most Bedrooms</SelectItem>
              <SelectItem value="sqf-desc">Largest Size</SelectItem>
            </SelectContent>
          </Select>

          <MobileFilterSheet
            filters={filters}
            onFiltersChange={onFiltersChange}
            onClearFilters={clearFilters}
            getActiveFilterCount={getActiveFilterCount}
            isOpen={isFilterOpen}
            onOpenChange={setIsFilterOpen}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search properties..."
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          className="pl-10 pr-4"
        />
      </div>

      {/* Sort */}
      <div className="space-y-2">
        <Label>Sort By</Label>
        <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="beds-desc">Most Bedrooms</SelectItem>
            <SelectItem value="sqf-desc">Largest Size</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <FilterControls
        filters={filters}
        onFiltersChange={onFiltersChange}
        onClearFilters={clearFilters}
      />
    </div>
  );
};

export default SearchFilters;
