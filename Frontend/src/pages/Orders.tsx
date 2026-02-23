import { Layout } from '@/components/Layout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';
import { Package, Clock, CheckCircle2, Truck } from 'lucide-react';
import { format } from 'date-fns';

const statusConfig = {
  pending: {
    label: 'Pending',
    color: 'bg-yellow-500',
    icon: Clock,
    badgeVariant: 'secondary' as const
  },
  in_production: {
    label: 'In Production',
    color: 'bg-blue-500',
    icon: Package,
    badgeVariant: 'default' as const
  },
  delivered: {
    label: 'Delivered',
    color: 'bg-green-500',
    icon: CheckCircle2,
    badgeVariant: 'outline' as const
  }
};

const OrdersPage = () => {
  const { orders } = useCart();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">No orders yet</h2>
              <p className="text-muted-foreground">
                When you place an order, it will appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map(order => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;

              return (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    {/* Order Header */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
                      <div>
                        <div className="flex items-center gap-3">
                          <h2 className="text-lg font-semibold text-foreground">{order.id}</h2>
                          <Badge variant={status.badgeVariant} className="flex items-center gap-1">
                            <StatusIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Placed on {format(new Date(order.orderDate), 'PPP')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">₹{order.totalPrice}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.items.length + order.customItems.length} item(s)
                        </p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4 mb-6">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex gap-4">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-grow">
                            <p className="font-medium">{item.product.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.selectedSize} • Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-medium">₹{item.product.price * item.quantity}</p>
                        </div>
                      ))}

                      {order.customItems.map((item, idx) => (
                        <div key={idx} className="flex gap-4">
                          <div
                            className="w-16 h-16 rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: item.color }}
                          >
                            <span className="text-xs bg-card/80 rounded px-1.5 py-0.5">Custom</span>
                          </div>
                          <div className="flex-grow">
                            <p className="font-medium">{item.clubName}</p>
                            <p className="text-sm text-muted-foreground capitalize">
                              {item.productType} • {item.size} • Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-medium">₹{item.price * item.quantity}</p>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Info */}
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Delivery Details</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground block">Name</span>
                          <span className="font-medium">{order.userDetails.name}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block">Roll No.</span>
                          <span className="font-medium">{order.userDetails.rollNumber}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block">Department</span>
                          <span className="font-medium">{order.userDetails.department}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground block">Mobile</span>
                          <span className="font-medium">{order.userDetails.mobile}</span>
                        </div>
                      </div>
                    </div>

                    {/* Status Timeline */}
                    <div className="mt-6 pt-4 border-t border-border">
                      <div className="flex items-center justify-between max-w-md">
                        {(['pending', 'in_production', 'delivered'] as const).map((s, idx) => {
                          const config = statusConfig[s];
                          const Icon = config.icon;
                          const isActive = order.status === s;
                          const isPast = 
                            (s === 'pending') ||
                            (s === 'in_production' && order.status !== 'pending') ||
                            (s === 'delivered' && order.status === 'delivered');

                          return (
                            <div key={s} className="flex items-center">
                              <div className={`flex flex-col items-center ${isActive ? 'text-primary' : isPast ? 'text-muted-foreground' : 'text-muted'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  isActive ? 'bg-primary text-primary-foreground' : 
                                  isPast ? 'bg-muted-foreground text-background' : 
                                  'bg-muted'
                                }`}>
                                  <Icon className="h-4 w-4" />
                                </div>
                                <span className="text-xs mt-1 text-center">{config.label}</span>
                              </div>
                              {idx < 2 && (
                                <div className={`w-12 h-0.5 mx-2 ${
                                  (s === 'pending' && order.status !== 'pending') ||
                                  (s === 'in_production' && order.status === 'delivered')
                                    ? 'bg-muted-foreground' 
                                    : 'bg-muted'
                                }`} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default OrdersPage;
