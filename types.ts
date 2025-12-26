
export interface Project {
  id: string;
  title: string;
  link: string;
  tag: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  isCustom?: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}
