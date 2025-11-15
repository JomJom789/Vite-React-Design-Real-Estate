
import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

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

interface FilterControlsProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

const availableAmenities = [
  "Swimming Pool", 
  "Gym", 
  "Garden", 
  "Garage",
  "City View",
  "Concierge",
  "Rooftop Access",
  "Valet Parking",
  "Mountain Views",
  "Utilities Available",
  "Quiet Area",
  "Private Garage",
  "Community Pool",
  "Patio",
  "Storage"
];

const FilterControls: React.FC<FilterControlsProps> = ({
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    const newSelectedAmenities = checked
      ? [...filters.selectedAmenities, amenity]
      : filters.selectedAmenities.filter(a => a !== amenity);
    
    updateFilter('selectedAmenities', newSelectedAmenities);
  };

  return (
    <div className="space-y-6">
      {/* Property Type */}
      <div className="space-y-2">
        <Label>Property Type</Label>
        <Select value={filters.type} onValueChange={(value) => updateFilter('type', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="House">House</SelectItem>
            <SelectItem value="Apartment">Apartment</SelectItem>
            <SelectItem value="Townhouse">Townhouse</SelectItem>
            <SelectItem value="Lot">Lot</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Status */}
      <div className="space-y-2">
        <Label>Status</Label>
        <Select value={filters.status} onValueChange={(value) => updateFilter('status', value)}>
          <SelectTrigger>
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Available">Available</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Sold">Sold</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Price Range</Label>
        <div className="px-3">
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => updateFilter('priceRange', value)}
            max={5000000}
            min={0}
            step={50000}
            className="w-full"
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>${filters.priceRange[0].toLocaleString()}</span>
          <span>${filters.priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Bedrooms */}
      <div className="space-y-2">
        <Label>Bedrooms</Label>
        <Select value={filters.beds} onValueChange={(value) => updateFilter('beds', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1+</SelectItem>
            <SelectItem value="2">2+</SelectItem>
            <SelectItem value="3">3+</SelectItem>
            <SelectItem value="4">4+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bathrooms */}
      <div className="space-y-2">
        <Label>Bathrooms</Label>
        <Select value={filters.baths} onValueChange={(value) => updateFilter('baths', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1+</SelectItem>
            <SelectItem value="2">2+</SelectItem>
            <SelectItem value="3">3+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Amenities */}
      <div className="space-y-4">
        <Label>Amenities</Label>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="pet-allowed" className="text-sm">Pet Friendly</Label>
            <Switch
              id="pet-allowed"
              checked={filters.petAllowed}
              onCheckedChange={(checked) => updateFilter('petAllowed', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="parking" className="text-sm">Parking Available</Label>
            <Switch
              id="parking"
              checked={filters.parking}
              onCheckedChange={(checked) => updateFilter('parking', checked)}
            />
          </div>
        </div>
      </div>

      {/* Additional Amenities with Checkboxes */}
      <div className="space-y-4">
        <Label>Additional Amenities</Label>
        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
          {availableAmenities.map((amenity) => (
            <div key={amenity} className="flex items-center space-x-2">
              <Checkbox 
                id={`amenity-${amenity.replace(/\s+/g, '-').toLowerCase()}`}
                checked={filters.selectedAmenities.includes(amenity)}
                onCheckedChange={(checked) => handleAmenityChange(amenity, checked === true)}
              />
              <Label 
                htmlFor={`amenity-${amenity.replace(/\s+/g, '-').toLowerCase()}`}
                className="text-sm cursor-pointer"
              >
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button 
        variant="outline" 
        onClick={onClearFilters}
        className="w-full"
      >
        Clear All Filters
      </Button>
    </div>
  );
};

export default FilterControls;
