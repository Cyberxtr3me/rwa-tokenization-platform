"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatPercentage } from "@/lib/utils";
import { ASSET_TYPE_LABELS, ECONOMIC_RIGHT_LABELS } from "@/lib/constants";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const progress = (project.raisedAmount / project.targetAmount) * 100;

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="aspect-video bg-muted relative">
        {project.coverImageUrl ? (
          <img src={project.coverImageUrl} alt={project.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            {ASSET_TYPE_LABELS[project.assetType] || project.assetType}
          </div>
        )}
        <Badge className="absolute right-2 top-2" variant="secondary">
          {ASSET_TYPE_LABELS[project.assetType]}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold leading-tight">{project.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {ECONOMIC_RIGHT_LABELS[project.economicRightType]} &middot; {project.jurisdiction}
            </p>
          </div>
          {project.tokenSymbol && (
            <Badge variant="outline" className="ml-2 shrink-0">
              ${project.tokenSymbol}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {project.shortDescription && (
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.shortDescription}</p>
        )}

        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Recaudado</span>
            <span className="font-medium">{formatCurrency(project.raisedAmount)} / {formatCurrency(project.targetAmount)}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-muted-foreground">Min. inversion</span>
            <p className="font-medium">{formatCurrency(project.minimumInvestment)}</p>
          </div>
          {project.expectedYield && (
            <div>
              <span className="text-muted-foreground">Rend. esperado</span>
              <p className="font-medium text-green-600">{formatPercentage(project.expectedYield)}</p>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Link href={`/marketplace/${project.slug}`} className="w-full">
          <Button className="w-full">Ver Proyecto</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
