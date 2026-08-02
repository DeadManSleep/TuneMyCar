import { NextRequest, NextResponse } from 'next/server';
import { searchVehicleByHsnTsn } from '@/src/services/vehicleService';
import {
  normalizeHsn,
  normalizeTsn,
  isValidHsn,
  isValidTsn,
} from '@/src/utils/validation';
import type { VehicleSearchResponse } from '@/src/types/vehicle';

const log = (...args: unknown[]) =>
  console.log('[API /api/vehicle/search]', ...args);

export async function POST(req: NextRequest) {
  log('POST received');
  let body: { hsn?: string; tsn?: string };
  try {
    body = await req.json();
    log('parsed body:', { hsn: body.hsn, tsn: body.tsn });
  } catch {
    log('failed to parse JSON body');
    const error: VehicleSearchResponse = {
      success: false,
      reason: 'INVALID_INPUT',
    };
    return NextResponse.json(error, { status: 400 });
  }

  const hsn = normalizeHsn(body.hsn ?? '');
  const tsn = normalizeTsn(body.tsn ?? '');
  log('normalized:', { hsn, tsn });

  if (!isValidHsn(hsn) || !isValidTsn(tsn)) {
    log('validation failed — returning 400 INVALID_INPUT');
    const error: VehicleSearchResponse = {
      success: false,
      reason: 'INVALID_INPUT',
    };
    return NextResponse.json(error, { status: 400 });
  }

  try {
    log('calling searchVehicleByHsnTsn...');
    const vehicle = await searchVehicleByHsnTsn(hsn, tsn);
    log('searchVehicleByHsnTsn returned:', vehicle);

    if (!vehicle) {
      log('no vehicle found — returning 404 NOT_FOUND');
      const notFound: VehicleSearchResponse = {
        success: false,
        reason: 'NOT_FOUND',
      };
      return NextResponse.json(notFound, { status: 404 });
    }

    log('vehicle found — returning 200');
    const response: VehicleSearchResponse = { success: true, vehicle };
    return NextResponse.json(response, { status: 200 });
  } catch (err) {
    log('searchVehicleByHsnTsn threw:', err);
    const error: VehicleSearchResponse = {
      success: false,
      reason: 'PROVIDER_ERROR',
    };
    return NextResponse.json(error, { status: 502 });
  }
}
