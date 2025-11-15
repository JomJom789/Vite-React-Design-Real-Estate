
import React from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { List, Map, Menu } from 'lucide-react';

interface PropertyHeaderProps {
  viewMode: 'list' | 'map';
  onViewModeChange: (mode: 'list' | 'map') => void;
  isMobileMenuOpen: boolean;
  onMobileMenuChange: (open: boolean) => void;
  children?: React.ReactNode;
}

const PropertyHeader: React.FC<PropertyHeaderProps> = ({
  viewMode,
  onViewModeChange,
  isMobileMenuOpen,
  onMobileMenuChange,
  children
}) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Premium Real Estate
            </h1>
            <p className="text-gray-600 mt-1">
              Discover your perfect property
            </p>
          </div>

          {/* Desktop View Toggle */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onViewModeChange('list')}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'map' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onViewModeChange('map')}
            >
              <Map className="h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Sheet open={isMobileMenuOpen} onOpenChange={onMobileMenuChange}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="md:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Filters & Search</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                {children}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default PropertyHeader;
