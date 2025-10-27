import React from 'react';
import { Card, CardContent } from './ui/card';
import { cn } from '../lib/utils';
import { LucideIcon } from 'lucide-react';

const StatsCard = ({
  title,
  value,
  change,
  changeType = 'positive',
  icon: Icon,
  iconColor = 'text-primary',
  className,
}) => {
  return (
    <Card className={cn('stats-card overflow-hidden', className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold">{value}</h3>
              {change && (
                <span
                  className={cn(
                    'text-sm font-medium',
                    changeType === 'positive'
                      ? 'text-success'
                      : changeType === 'negative'
                      ? 'text-destructive'
                      : 'text-muted-foreground'
                  )}
                >
                  {changeType === 'positive' && '+'}
                  {change}
                </span>
              )}
            </div>
          </div>
          {Icon && (
            <div
              className={cn(
                'p-3 rounded-lg bg-muted/50',
                iconColor
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;