import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  subtitleColor?: string;
  className?: string;
}

export function StatsCard({
  title,
  value,
  subtitle,
  subtitleColor,
  className,
}: StatsCardProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        {subtitle && (
          <p
            className={cn(
              "mt-1 text-sm text-muted-foreground",
              subtitleColor
            )}
          >
            {subtitle}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
