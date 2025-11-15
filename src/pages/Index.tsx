
import React, { useState, useEffect } from 'react';
import { sampleProperties, Property } from '@/data/properties';
import PropertyCard from '@/components/PropertyCard';
import SearchFilters from '@/components/SearchFilters';
import PropertyMap from '@/components/PropertyMap';
import PropertyHeader from '@/components/PropertyHeader';
import PropertyGrid from '@/components/PropertyGrid';
import PropertyResultsHeader from '@/components/PropertyResultsHeader';
import FilterPagination from '@/components/filters/FilterPagination';
import NoResults from '@/components/NoResults';
import { usePropertyFilters } from '@/hooks/usePropertyFilters';
import { useToast } from '@/hooks/use-toast';
import { usePagination } from '@/hooks/usePagination';

const Index = () => {
  const [properties, setProperties] = useState<Property[]>(sampleProperties);
  const [isLoading, setIsLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | undefined>();
  const [isAddingMode, setIsAddingMode] = useState(false);
  const { toast } = useToast();
  
  const {
    filters,
    setFilters,
    filteredProperties,
    getActiveFilterCount,
    clearFilters
  } = usePropertyFilters(properties);
  
  const {
    currentPage,
    totalPages,
    itemsPerPage,
    paginatedData,
    goToPage,
    resetPage,
    changeItemsPerPage,
    hasNextPage,
    hasPrevPage
  } = usePagination({
    totalItems: filteredProperties.length,
    initialItemsPerPage: 6
  });

  // Get paginated properties
  const paginatedProperties = filteredProperties.slice(
    paginatedData.startIndex,
    paginatedData.endIndex
  );

  // Reset to first page when filters change
  useEffect(() => {
    resetPage();
  }, [filters, resetPage]);

  const handlePropertySelect = (propertyId: string) => {
    setSelectedPropertyId(propertyId);
    if (viewMode !== 'map') {
      setViewMode('map');
    }
  };

  const handleAddProperty = (newProperty: Omit<Property, 'id'>) => {
    const id = (properties.length + 1).toString();
    const propertyWithId: Property = { ...newProperty, id };
    setProperties(prev => [...prev, propertyWithId]);
    
    toast({
      title: "Property Added",
      description: `${newProperty.title} has been added successfully.`,
    });
  };

  const toggleAddingMode = () => {
    setIsAddingMode(prev => !prev);
    if (!isAddingMode) {
      setViewMode('map');
    }
  };

  // Get the selected property safely
  const selectedProperty = selectedPropertyId ? filteredProperties.find(p => p.id === selectedPropertyId) : undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <PropertyHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuChange={setIsMobileMenuOpen}
      >
        <SearchFilters
          filters={filters}
          onFiltersChange={setFilters}
          isMobile={true}
        />
      </PropertyHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          {viewMode !== 'map' && (
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <SearchFilters
                filters={filters}
                onFiltersChange={setFilters}
              />
            </aside>
          )}

          {/* Main Content */}
          <main className="flex-1">
            {/* Mobile Filters */}
            {viewMode !== 'map' && (
              <div className="lg:hidden mb-6">
                <SearchFilters
                  filters={filters}
                  onFiltersChange={setFilters}
                  isMobile={true}
                />
              </div>
            )}

            {/* Results Header */}
            <PropertyResultsHeader
              propertyCount={filteredProperties.length}
              activeFilterCount={getActiveFilterCount()}
            />

            {/* Pagination Controls - Top */}
            {filteredProperties.length > 0 && (
              <div className="mb-6">
                <FilterPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={goToPage}
                  hasNextPage={hasNextPage}
                  hasPrevPage={hasPrevPage}
                  itemsPerPage={itemsPerPage}
                  onItemsPerPageChange={changeItemsPerPage}
                  totalItems={filteredProperties.length}
                  showPagination={true}
                />
              </div>
            )}

            {/* Map Section */}
            <div className="h-[400px] mb-8">
              <PropertyMap
                properties={filteredProperties}
                selectedPropertyId={selectedPropertyId}
                onPropertySelect={setSelectedPropertyId}
                onAddProperty={handleAddProperty}
                isAddingMode={isAddingMode}
                onToggleAddingMode={toggleAddingMode}
              />
            </div>

            {/* Property Cards Section */}
            <PropertyGrid
              properties={paginatedProperties}
              isLoading={isLoading}
              selectedPropertyId={selectedPropertyId}
              onPropertySelect={handlePropertySelect}
            />

            {/* Pagination Controls - Bottom */}
            {filteredProperties.length > 0 && (
              <FilterPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
                hasNextPage={hasNextPage}
                hasPrevPage={hasPrevPage}
                itemsPerPage={itemsPerPage}
                onItemsPerPageChange={changeItemsPerPage}
                totalItems={filteredProperties.length}
                showPagination={true}
              />
            )}

            {/* Selected Property in Map View */}
            {viewMode === 'map' && selectedProperty && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Selected Property</h3>
                <div className="max-w-md">
                  <PropertyCard 
                    property={selectedProperty} 
                    onSelect={handlePropertySelect}
                    isSelected={true}
                  />
                </div>
              </div>
            )}

            {/* No Results */}
            {!isLoading && filteredProperties.length === 0 && (
              <NoResults onClearFilters={clearFilters} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
