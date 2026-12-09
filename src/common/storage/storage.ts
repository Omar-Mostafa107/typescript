/**
 * Generic Data Storage Class (Requirement 7: Generics)
 
 */
export class Storage<T> {
  private items: T[] = [];


  public addItem(item: T): void {
    this.items.push(item);
  }

 
  public removeItem(target: T | ((item: T) => boolean)): boolean {
    const initialLength = this.items.length;

    if (typeof target === "function") {
      const predicate = target as (item: T) => boolean;
      this.items = this.items.filter((item) => !predicate(item));
    } else {
      const index = this.items.indexOf(target);
      if (index !== -1) {
        this.items.splice(index, 1);
      }
    }

    return this.items.length < initialLength;
  }


  public getAllItems(): T[] {
    return [...this.items];
  }


  public findItem(predicate: (item: T) => boolean): T | undefined {
    return this.items.find(predicate);
  }

  
  public count(): number {
    return this.items.length;
  }


  public clear(): void {
    this.items = [];
  }
}
