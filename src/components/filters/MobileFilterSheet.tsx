
import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Filter } from 'lucide-react';
import FilterControls from './FilterControls';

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

interface MobileFilterSheetProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  getActiveFilterCount: () => number;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const MobileFilterSheet: React.FC<MobileFilterSheetProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  getActiveFilterCount,
  isOpen,
  onOpenChange
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative">
          <Filter className="h-4 w-4 mr-2" />
          Filter
          {getActiveFilterCount() > 0 && (
            <Badge className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
              {getActiveFilterCount()}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[80vh] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Properties</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <FilterControls
            filters={filters}
            onFiltersChange={onFiltersChange}
            onClearFilters={onClearFilters}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileFilterSheet;
