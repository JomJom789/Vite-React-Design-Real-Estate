import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import { Property } from '@/data/properties';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Bed, Bath, Plus } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import AddPropertyForm from './AddPropertyForm';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface PropertyMapProps {
  properties: Property[];
  selectedPropertyId?: string;
  onPropertySelect: (propertyId: string) => void;
  onAddProperty?: (property: Omit<Property, 'id'>) => void;
  isAddingMode?: boolean;
  onToggleAddingMode?: () => void;
}

// Component to handle map updates when selected property changes
const MapUpdater: React.FC<{ selectedPropertyId?: string; properties: Property[] }> = ({ 
  selectedPropertyId, 
  properties 
}) => {
  const map = useMap();

  useEffect(() => {
    if (selectedPropertyId) {
      const property = properties.find(p => p.id === selectedPropertyId);
      if (property) {
        // Generate coordinates based on city for demo purposes
        const coords = getCityCoordinates(property.city);
        map.setView(coords, 15);
      }
    }
  }, [selectedPropertyId, properties, map]);

  return null;
};

// Component to handle map click for adding new properties
const MapClickHandler: React.FC<{ 
  isAddingMode: boolean; 
  onLocationSelect: (coords: [number, number]) => void;
}> = ({ isAddingMode, onLocationSelect }) => {
  useMapEvents({
    click: (e) => {
      if (isAddingMode) {
        onLocationSelect([e.latlng.lat, e.latlng.lng]);
      }
    }
  });
  return null;
};

// Helper function to generate coordinates for demo purposes
const getCityCoordinates = (city: string): [number, number] => {
  const cityCoords: { [key: string]: [number, number] } = {
    'Malibu': [34.0259, -118.7798],
    'Los Angeles': [34.0522, -118.2437],
    'Beverly Hills': [34.0736, -118.4004],
    'Santa Monica': [34.0195, -118.4912],
  };
  return cityCoords[city] || [34.0522, -118.2437]; // Default to LA
};

const PropertyMap: React.FC<PropertyMapProps> = ({ 
  properties, 
  selectedPropertyId, 
  onPropertySelect,
  onAddProperty,
  isAddingMode = false,
  onToggleAddingMode
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCoordinates, setSelectedCoordinates] = useState<[number, number] | null>(null);

  const handleLocationSelect = (coords: [number, number]) => {
    setSelectedCoordinates(coords);
    setShowAddForm(true);
  };

  const handleAddProperty = (property: Omit<Property, 'id'>) => {
    if (onAddProperty) {
      onAddProperty(property);
    }
    setShowAddForm(false);
    setSelectedCoordinates(null);
    if (onToggleAddingMode) {
      onToggleAddingMode();
    }
  };

  const handleCancelAdd = () => {
    setShowAddForm(false);
    setSelectedCoordinates(null);
    if (onToggleAddingMode) {
      onToggleAddingMode();
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-500';
      case 'Pending':
        return 'bg-yellow-500';
      case 'Sold':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  // Create custom icon for selected property
  const createCustomIcon = (isSelected: boolean) => {
    return L.divIcon({
      html: `<div style="
        background-color: ${isSelected ? '#ef4444' : '#3b82f6'};
        width: 25px;
        height: 25px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
        transition: all 0.3s ease;
      ">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>`,
      className: '',
      iconSize: [25, 25],
      iconAnchor: [12.5, 25],
    });
  };

  return (
    <>
      <div className="h-full w-full rounded-lg overflow-hidden border relative">
        {onToggleAddingMode && (
          <div className="absolute top-4 right-4 z-10">
            <Button
              variant={isAddingMode ? "destructive" : "default"}
              size="sm"
              onClick={onToggleAddingMode}
              className="shadow-lg"
            >
              <Plus className="h-4 w-4 mr-2" />
              {isAddingMode ? 'Cancel Adding' : 'Add Property'}
            </Button>
          </div>
        )}
        
        {isAddingMode && (
          <div className="absolute top-16 right-4 z-10 bg-white p-3 rounded-lg shadow-lg border">
            <p className="text-sm text-gray-600">
              Click on the map to select a location for the new property
            </p>
          </div>
        )}

        <MapContainer
          center={[34.0522, -118.2437]}
          zoom={10}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapUpdater selectedPropertyId={selectedPropertyId} properties={properties} />
          <MapClickHandler isAddingMode={isAddingMode} onLocationSelect={handleLocationSelect} />
          
          {properties.map((property) => {
            const coords = getCityCoordinates(property.city);
            const isSelected = property.id === selectedPropertyId;
            
            return (
              <Marker
                key={property.id}
                position={coords}
                icon={createCustomIcon(isSelected)}
                eventHandlers={{
                  click: () => !isAddingMode && onPropertySelect(property.id),
                }}
              >
                <Popup>
                  <Card className="w-64 border-0 shadow-none">
                    <CardContent className="p-3">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold text-sm line-clamp-1">
                            {property.title}
                          </h4>
                          <Badge className={`text-white text-xs ${getStatusColor(property.status)}`}>
                            {property.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center text-gray-600 text-xs">
                          <MapPin className="h-3 w-3 mr-1" />
                          {property.city}, {property.state}
                        </div>
                        
                        <div className="text-lg font-bold text-primary">
                          {formatPrice(property.price)}
                        </div>
                        
                        <div className="flex items-center gap-3 text-xs text-gray-600">
                          {property.beds > 0 && (
                            <div className="flex items-center gap-1">
                              <Bed className="h-3 w-3" />
                              <span>{property.beds}</span>
                            </div>
                          )}
                          {property.bath > 0 && (
                            <div className="flex items-center gap-1">
                              <Bath className="h-3 w-3" />
                              <span>{property.bath}</span>
                            </div>
                          )}
                          <div className="text-xs">
                            {property.sqf.toLocaleString()} sqft
                          </div>
                        </div>
                        
                        <img
                          src={property.carouselImages[0]}
                          alt={property.title}
                          className="w-full h-24 object-cover rounded"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {showAddForm && selectedCoordinates && onAddProperty && (
        <AddPropertyForm
          coordinates={selectedCoordinates}
          onAddProperty={handleAddProperty}
          onCancel={handleCancelAdd}
        />
      )}
    </>
  );
};

export default PropertyMap;
