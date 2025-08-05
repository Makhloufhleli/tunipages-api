import { BusinessSector } from '@app/entities/BusinessSector';
import { Client } from '@app/entities/Client';
import { Entity, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity()
export class ClientBusinessSectors {
  @PrimaryColumn()
  clientId: number;

  @PrimaryColumn()
  sectorId: number;

  @ManyToOne(() => Client, (client) => client.businessSectors)
  client: Client;

  @ManyToOne(() => BusinessSector, (sector) => sector.users)
  sector: BusinessSector;
}
