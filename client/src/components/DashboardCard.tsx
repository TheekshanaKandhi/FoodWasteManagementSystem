import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, ArrowRight, Eye } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
    label: string;
  };
  progress?: {
    value: number;
    max: number;
    label: string;
  };
  actions?: {
    primary?: {
      label: string;
      onClick: () => void;
    };
    secondary?: {
      label: string;
      onClick: () => void;
    };
  };
  variant?: 'default' | 'success' | 'warning' | 'info';
  icon?: React.ReactNode;
}

export default function DashboardCard({
  title,
  value,
  description,
  trend,
  progress,
  actions,
  variant = 'default',
  icon
}: DashboardCardProps) {
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return 'border-primary/20 bg-primary/5';
      case 'warning':
        return 'border-chart-2/20 bg-chart-2/5';
      case 'info':
        return 'border-chart-3/20 bg-chart-3/5';
      default:
        return '';
    }
  };

  const getTrendColor = (direction: 'up' | 'down') => {
    return direction === 'up' ? 'text-primary' : 'text-chart-2';
  };

  return (
    <Card className={`hover-elevate transition-all duration-200 ${getVariantStyles()}`} data-testid={`card-dashboard-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && (
          <div className={`p-2 rounded-md ${
            variant === 'success' ? 'bg-primary/10 text-primary' :
            variant === 'warning' ? 'bg-chart-2/10 text-chart-2' :
            variant === 'info' ? 'bg-chart-3/10 text-chart-3' :
            'bg-muted text-muted-foreground'
          }`}>
            {icon}
          </div>
        )}
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          {/* Main Value */}
          <div>
            <div className="text-2xl font-bold" data-testid={`value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {value}
            </div>
            {description && (
              <p className="text-xs text-muted-foreground mt-1" data-testid={`description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                {description}
              </p>
            )}
          </div>

          {/* Trend */}
          {trend && (
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1 ${getTrendColor(trend.direction)}`}>
                {trend.direction === 'up' ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span className="text-sm font-medium">
                  {trend.value > 0 ? '+' : ''}{trend.value}%
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {trend.label}
              </span>
            </div>
          )}

          {/* Progress */}
          {progress && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{progress.label}</span>
                <span>{progress.value}/{progress.max}</span>
              </div>
              <Progress 
                value={(progress.value / progress.max) * 100} 
                className="h-2"
                data-testid={`progress-${title.toLowerCase().replace(/\s+/g, '-')}`}
              />
            </div>
          )}

          {/* Actions */}
          {actions && (
            <div className="flex gap-2 pt-2">
              {actions.primary && (
                <Button 
                  size="sm" 
                  onClick={actions.primary.onClick}
                  className="flex-1"
                  data-testid={`button-primary-${title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {actions.primary.label}
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              )}
              {actions.secondary && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={actions.secondary.onClick}
                  data-testid={`button-secondary-${title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Eye className="mr-2 h-3 w-3" />
                  {actions.secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}