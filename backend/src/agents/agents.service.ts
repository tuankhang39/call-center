import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Agent } from './agent.entity';

@Injectable()
export class AgentsService {
  constructor(
    @InjectRepository(Agent)
    private repo: Repository<Agent>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<Agent>) {
    const agent = this.repo.create(data);

    return this.repo.save(agent);
  }
}
