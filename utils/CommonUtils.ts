export class CommonUtils {
  static formatLog(message: string): string {
    return `[SDET-LOGGER] ${new Date().toISOString()} - ${message}`;
  }

  static log(message: string): void {
    console.log(this.formatLog(message));
  }
}
