import type { Catch } from '@/data/schema';
import CatchesRepository from '@/repositories/catches.repository.mysql';

class CatchesService {
  private catches: Catch[] = [];
  private repository: CatchesRepository;

  constructor() {
    this.repository = new CatchesRepository();
  }

  private async loadCatches() {
    const storedCatches = await this.repository.getAll();
    if (storedCatches) {
      this.catches = storedCatches;
    }
  }

  public async getAllCatches(): Promise<Catch[]> {
    try {
      await this.loadCatches();
      return this.catches;
    } catch (error) {
      console.error('[service] Error fetching catches:', error);
      throw error;
    }
  }

  public async addCatch(newCatch: Catch): Promise<void> {
    try {
      await this.repository.saveOne(newCatch);
      this.catches.push(newCatch);
    } catch (error) {
      console.error('[service] Error saving catch:', error);
      throw error;
    }
  }
}

export default CatchesService;
