import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (search) {
      return this.communities.filter((community) =>
        community.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return this.communities;
  }

  findOne(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException(`Community with ID ${id} not found`);
    }

    return community;
  }

  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const newCommunity: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(newCommunity);
    return newCommunity;
  }
}