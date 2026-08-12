'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Store } from 'lucide-react';

interface ShopTriggerCardProps {
  onOpen: () => void;
}

export default function ShopTriggerCard({ onOpen }: ShopTriggerCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium font-headline">Power-up Shop</CardTitle>
        <Store className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">Use your coins to buy boosts!</p>
        <Button onClick={onOpen} className="w-full">
          Open Shop
        </Button>
      </CardContent>
    </Card>
  );
}
