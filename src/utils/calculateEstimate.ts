import {
  estimatorAddOns,
  estimatorScales,
  estimatorServices,
  type EstimatorAddOnOption,
  type EstimatorScaleOption,
  type EstimatorServiceOption,
} from '../data/estimator';
import type { ServiceCategoryId } from '../types/common';

export interface EstimateInput {
  serviceId: ServiceCategoryId;
  scaleId: string;
  addOnIds: string[];
}

export interface EstimateResult {
  service: EstimatorServiceOption;
  scale: EstimatorScaleOption;
  selectedAddOns: EstimatorAddOnOption[];
  basePrice: number;
  scalePrice: number;
  addOnsTotal: number;
  totalPrice: number;
  isCustom: boolean;
}

export function calculateEstimate({
  serviceId,
  scaleId,
  addOnIds,
}: EstimateInput): EstimateResult {
  const service =
    estimatorServices.find((item) => item.id === serviceId) ?? estimatorServices[0];
  const scale =
    estimatorScales.find((item) => item.id === scaleId) ?? estimatorScales[0];

  const uniqueAddOnIds = new Set(addOnIds);
  const selectedAddOns = estimatorAddOns.filter((addon) => uniqueAddOnIds.has(addon.id));
  const addOnsTotal = selectedAddOns.reduce(
    (sum, addon) => sum + (Number.isFinite(addon.price) ? Math.max(0, addon.price) : 0),
    0,
  );

  const isCustom = service.isCustom;
  const basePrice = isCustom || !Number.isFinite(service.basePrice) ? 0 : Math.max(0, service.basePrice);
  const scalePrice =
    isCustom || !Number.isFinite(scale.additionalCost) ? 0 : Math.max(0, scale.additionalCost);
  const totalPrice = basePrice + scalePrice + addOnsTotal;

  return {
    service,
    scale,
    selectedAddOns,
    basePrice,
    scalePrice,
    addOnsTotal,
    totalPrice,
    isCustom,
  };
}
