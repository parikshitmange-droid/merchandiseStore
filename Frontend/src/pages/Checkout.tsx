import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/CartContext';
import { UserDetails } from '@/types';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, customItems, getTotalPrice, placeOrder } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userDetails, setUserDetails] = useState<UserDetails>({
    name: '',
    rollNumber: '',
    department: '',
    mobile: ''
  });

  const isEmpty = cartItems.length === 0 && customItems.length === 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userDetails.name || !userDetails.rollNumber || !userDetails.department || !userDetails.mobile) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!/^\d{10}$/.test(userDetails.mobile)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      const order = placeOrder(userDetails);
      toast.success('Order placed successfully!', {
        description: `Order ID: ${order.id}`
      });
      navigate('/orders');
    }, 1500);
  };

  if (isEmpty) {
    navigate('/cart');
    return null;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-6">Delivery Details</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={userDetails.name}
                        onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rollNumber">Roll Number / Employee ID *</Label>
                      <Input
                        id="rollNumber"
                        placeholder="e.g., 21CSE001"
                        value={userDetails.rollNumber}
                        onChange={(e) => setUserDetails({ ...userDetails, rollNumber: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="department">Department *</Label>
                      <Input
                        id="department"
                        placeholder="e.g., Computer Science"
                        value={userDetails.department}
                        onChange={(e) => setUserDetails({ ...userDetails, department: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number *</Label>
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={userDetails.mobile}
                        onChange={(e) => setUserDetails({ ...userDetails, mobile: e.target.value })}
                        required
                        maxLength={10}
                      />
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="bg-secondary/30 rounded-lg p-4 mt-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-secondary-foreground mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-secondary-foreground">Campus Delivery Only</h3>
                        <p className="text-sm text-secondary-foreground/80">
                          Your order will be delivered to your department within the Medicaps University campus.
                          You will be notified via SMS when your order is ready for pickup.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full gap-2 mt-6" 
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>Processing...</>
                    ) : (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        Place Order - ₹{getTotalPrice()}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {cartItems.map(item => (
                    <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 object-cover rounded"
                      />
                      <div className="flex-grow">
                        <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">{item.selectedSize} × {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium">₹{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                  
                  {customItems.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <div
                        className="w-14 h-14 rounded flex items-center justify-center"
                        style={{ backgroundColor: item.color }}
                      >
                        <span className="text-[10px] bg-card/80 rounded px-1">Custom</span>
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-medium line-clamp-1">{item.clubName}</p>
                        <p className="text-xs text-muted-foreground capitalize">{item.productType} × {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{getTotalPrice()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">₹{getTotalPrice()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
