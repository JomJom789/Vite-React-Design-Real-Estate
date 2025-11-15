import React, { useState, useEffect } from 'react';
import { Property } from '@/data/properties';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, ArrowRight, Bed, Bath, MapPin } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onSelect?: (propertyId: string) => void;
  isSelected?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ 
  property, 
  onSelect,
  isSelected = false 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Reset carousel when property changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [property.id]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentImageIndex((prev) => 
      prev === property.carouselImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.carouselImages.length - 1 : prev - 1
    );
  };

  const selectImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCurrentImageIndex(index);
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

  const handleCardClick = () => {
    onSelect?.(property.id);
  };

  return (
    <Card 
      className={`group overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white cursor-pointer ${
        isSelected ? 'ring-2 ring-primary shadow-lg' : ''
      }`}
      onClick={handleCardClick}
    >
      {/* Image Carousel */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.carouselImages[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Carousel Controls */}
        {property.carouselImages.length > 1 && (
          <>
            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-10"
              onClick={prevImage}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-10"
              onClick={nextImage}
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {/* Image Indicators */}
        {property.carouselImages.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {property.carouselImages.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
                onClick={(e) => selectImage(index, e)}
              />
            ))}
          </div>
        )}

        {/* Status Badge */}
        <Badge 
          className={`absolute top-2 right-2 text-white ${getStatusColor(property.status)}`}
        >
          {property.status}
        </Badge>

        {/* Property Type */}
        <Badge variant="secondary" className="absolute top-2 left-2">
          {property.type}
        </Badge>

        {/* Selected Indicator */}
        {isSelected && (
          <div className="absolute inset-0 bg-primary/10 border-2 border-primary rounded-lg"></div>
        )}
      </div>

      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">
              {property.title}
            </h3>
            <div className="flex items-center text-gray-600 text-sm mb-2">
              <MapPin className="h-4 w-4 mr-1" />
              {property.address}, {property.city}, {property.state}
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">
              {formatPrice(property.price)}
            </p>
            <p className="text-sm text-gray-500">
              {property.totalSlots} slots available
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {property.description}
        </p>

        {/* Property Details */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
          {property.beds > 0 && (
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.beds} beds</span>
            </div>
          )}
          {property.bath > 0 && (
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.bath} baths</span>
            </div>
          )}
          <div className="text-xs">
            {property.sqf.toLocaleString()} sqft
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1 mb-4">
          {property.amenities.slice(0, 3).map((amenity, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {amenity}
            </Badge>
          ))}
          {property.amenities.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{property.amenities.length - 3} more
            </Badge>
          )}
        </div>

        {/* Quick Info Icons */}
        <div className="flex gap-2 mb-4">
          {property.isPetAllowed && (
            <Badge variant="secondary" className="text-xs">
              Pet Friendly
            </Badge>
          )}
          {property.haveParking && (
            <Badge variant="secondary" className="text-xs">
              Parking
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={property.picUrl} alt="Agent" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <span className="text-sm text-gray-600">View Details</span>
          </div>
          <Button size="sm" className="transition-all hover:scale-105">
            Contact Agent
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PropertyCard;
