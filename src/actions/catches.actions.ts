'use server';
import type { Catch } from '@/data/schema';
import CatchesService from '@/services/catches';

const catchesService = new CatchesService();

export const saveCatch = async (catchData: Catch) => {
  try {
    await catchesService.addCatch(catchData);
  } catch (error) {
    console.error('[action] Error saving catch:', error);
    throw error;
  }
};
