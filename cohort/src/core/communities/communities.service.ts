import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.type';

export interface CreateCommunityDto {
  name: string;
  description: string;
  type: string;
}

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [
    {
      id: '1',
      name: 'Backend Builders',
      description: 'APIs, databases, and system design.',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }
    const term = search.trim().toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const created: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date().toISOString(),
    };
    this.communities.push(created);
    return created;
  }
}
