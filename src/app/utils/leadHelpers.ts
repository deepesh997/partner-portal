// Helper function to check missing fields in a lead
export function getLeadMissingFields(lead: any): string[] {
  const missing: string[] = [];
  
  // Critical fields that should always be present
  if (!lead.phone) missing.push('Phone');
  if (!lead.title) missing.push('Job Title');
  if (!lead.requirementName) missing.push('Requirement');
  if (!lead.productInterest) missing.push('Product Interest');
  if (!lead.value || lead.value === 0) missing.push('Deal Value');
  if (!lead.company?.industry) missing.push('Industry');
  if (!lead.company?.size) missing.push('Company Size');
  if (!lead.company?.website) missing.push('Website');
  
  return missing;
}

// Helper function to get completeness percentage
export function getLeadCompleteness(lead: any): number {
  const totalFields = 11; // Total number of optional but important fields
  const missingFields = getLeadMissingFields(lead);
  const filledFields = totalFields - missingFields.length;
  
  return Math.round((filledFields / totalFields) * 100);
}
