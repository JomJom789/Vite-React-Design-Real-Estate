
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Property } from '@/data/properties';
import { X } from 'lucide-react';

interface AddPropertyFormProps {
  coordinates: [number, number];
  onAddProperty: (property: Omit<Property, 'id'>) => void;
  onCancel: () => void;
}

const AddPropertyForm: React.FC<AddPropertyFormProps> = ({
  coordinates,
  onAddProperty,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    type: '',
    beds: '',
    bath: '',
    sqf: '',
    address: '',
    city: '',
    state: 'CA',
    postalCode: '',
    isPetAllowed: false,
    haveParking: false,
    status: 'Available' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProperty: Omit<Property, 'id'> = {
      carouselImages: ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800'],
      type: formData.type,
      zoning: 'Residential',
      permittedUse: 'Single Family',
      title: formData.title,
      description: formData.description,
      price: parseInt(formData.price),
      totalSlots: parseInt(formData.beds) || 1,
      picUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      amenities: formData.haveParking ? ['Parking'] : [],
      highlights: ['New Property'],
      isPetAllowed: formData.isPetAllowed,
      haveParking: formData.haveParking,
      beds: parseInt(formData.beds) || 0,
      bath: parseInt(formData.bath) || 0,
      sqm: Math.round(parseInt(formData.sqf) * 0.092903),
      sqf: parseInt(formData.sqf),
      address: formData.address,
      city: formData.city,
      state: formData.state,
      country: 'USA',
      postalCode: formData.postalCode,
      status: formData.status
    };

    onAddProperty(newProperty);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Add New Property</CardTitle>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-gray-100 rounded">
            <p className="text-sm text-gray-600">
              Selected coordinates: {coordinates[0].toFixed(4)}, {coordinates[1].toFixed(4)}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Property Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="type">Property Type</Label>
                <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                    <SelectItem value="Townhouse">Townhouse</SelectItem>
                    <SelectItem value="Lot">Lot</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="beds">Bedrooms</Label>
                <Input
                  id="beds"
                  type="number"
                  value={formData.beds}
                  onChange={(e) => handleInputChange('beds', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="bath">Bathrooms</Label>
                <Input
                  id="bath"
                  type="number"
                  value={formData.bath}
                  onChange={(e) => handleInputChange('bath', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="sqf">Square Feet</Label>
                <Input
                  id="sqf"
                  type="number"
                  value={formData.sqf}
                  onChange={(e) => handleInputChange('sqf', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="postalCode">Postal Code</Label>
                <Input
                  id="postalCode"
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange('postalCode', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Sold">Sold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                required
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="petAllowed"
                  checked={formData.isPetAllowed}
                  onCheckedChange={(checked) => handleInputChange('isPetAllowed', checked as boolean)}
                />
                <Label htmlFor="petAllowed">Pet Allowed</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="parking"
                  checked={formData.haveParking}
                  onCheckedChange={(checked) => handleInputChange('haveParking', checked as boolean)}
                />
                <Label htmlFor="parking">Parking Available</Label>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit">
                Add Property
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddPropertyForm;
