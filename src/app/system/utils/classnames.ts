// Classnames Utility
// Helper for conditional and merged classnames

type ClassValue = string | number | boolean | undefined | null | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  
  for (const input of inputs) {
    if (!input) continue;
    
    if (typeof input === 'string') {
      classes.push(input);
    } else if (Array.isArray(input)) {
      const nestedResult = cn(...input);
      if (nestedResult) {
        classes.push(nestedResult);
      }
    }
  }
  
  return classes.join(' ');
}

// Conditional class helper
export function conditionalClass(
  condition: boolean,
  trueClass: string,
  falseClass?: string
): string {
  return condition ? trueClass : (falseClass || '');
}

// Merge classes helper (removes duplicates)
export function mergeClasses(...classes: string[]): string {
  const classSet = new Set(
    classes
      .filter(Boolean)
      .join(' ')
      .split(' ')
      .filter(Boolean)
  );
  return Array.from(classSet).join(' ');
}
