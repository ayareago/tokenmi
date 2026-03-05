import type { Warning } from '../shared/types';

class WarningStoreClass {
  private warnings: Warning[] = [];

  add(warning: Warning): void {
    this.warnings.push(warning);
  }

  addTokenWarning(
    tokenName: string,
    category: string,
    message: string,
    severity: 'warn' | 'error' = 'warn',
  ): void {
    this.add({ tokenName, category, severity, message });
  }

  getAll(): Warning[]  { return [...this.warnings]; }
  clear():  void       { this.warnings = []; }
  count():  number     { return this.warnings.length; }
}

export const WarningStore = new WarningStoreClass();
