export const proposal = {
  provider: 'Code Roasters S.A.', client: 'Unidad de Medicina Materno Fetal Choluteca',
  brand: 'UMEF Choluteca', domain: 'umefcholuteca.com',
  website: 800, depositRate: 0.5, hostingYears: 2, annualRenewal: 150,
  onboarding: 300, subscription: 79,
} as const;
export const deposit = proposal.website * proposal.depositRate;
export const initialPayment = deposit + proposal.onboarding;
export const money = (amount: number) => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(amount);
