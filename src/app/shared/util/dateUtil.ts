export class DateUtil {

  static format(value: any): string | null {
    if (!value) return null;

    if (typeof value === 'string') {
      // déjà ISO yyyy-MM-dd
      if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return value;
      }

      // dd/MM/yyyy → yyyy-MM-dd
      const parts = value.split('/');
      if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
      }
    }

    const d = new Date(value);
    if (isNaN(d.getTime())) return null;

    return d.toISOString().substring(0, 10);
  }
}
